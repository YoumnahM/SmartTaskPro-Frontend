import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { TokenModel } from '../models/TokenModel';
import { environment } from '../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly storageKey = 'smarttaskpro_user';

  login(payload: LoginRequest): Observable<TokenModel> {
    return this.http.post<TokenModel>(`${this.apiUrl}/login`, payload).pipe(
      tap((response) => this.setSession(response))
    );
  }

  register(payload: RegisterRequest): Observable<TokenModel> {
    return this.http.post<TokenModel>(`${this.apiUrl}/register`, payload).pipe(
      tap((response) => this.setSession(response))
    );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }

  getToken(): string | null {
    const user = this.getUser();
    return user?.token ?? null;
  }

  getUser(): TokenModel | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as TokenModel;
    } catch {
      this.logout();
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private setSession(response: TokenModel): void {
    localStorage.setItem(this.storageKey, JSON.stringify(response));
  }
}