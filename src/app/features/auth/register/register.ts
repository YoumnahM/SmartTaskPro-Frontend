import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../../core/services/authentication.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  private authService = inject(AuthenticationService);
  private router = inject(Router);
  private toastr = inject(ToastrService);

  fullName = '';
  email = '';
  password = '';
  loading = false;

  register(): void {
    if (!this.fullName || !this.email || !this.password) {
      this.toastr.warning('All fields are required.', 'Validation');
      return;
    }

    if (this.password.length < 6) {
      this.toastr.warning('Password must be at least 6 characters.', 'Validation');
      return;
    }

    this.loading = true;

    this.authService.register({
      fullName: this.fullName,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        this.toastr.success(`Welcome ${response.fullName}`, 'Registration Successful');
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}