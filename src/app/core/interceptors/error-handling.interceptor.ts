import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorHandlingInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastrService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Something went wrong. Please try again.';

      if (error.error) {
        if (typeof error.error === 'string') {
          message = error.error;
        } else if (error.error.message) {
          message = error.error.message;
        } else if (error.error.title) {
          message = error.error.title;
        } else if (error.error.errors) {
          const validationErrors = Object.values(error.error.errors)
            .flat()
            .join(' | ');
          if (validationErrors) {
            message = validationErrors;
          }
        }
      }

      if (error.status === 0) {
        message = 'Cannot connect to the server.';
      } else if (error.status === 401) {
        message = 'Unauthorized. Please login again.';
      } else if (error.status === 403) {
        message = 'Access denied.';
      } else if (error.status === 404) {
        message = 'Resource not found.';
      }

      toastr.error(message, 'Error');
      return throwError(() => error);
    })
  );
};