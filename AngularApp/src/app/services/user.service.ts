import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginModel, RegisterModel, AuthResponse } from '../models/user.model';

// Base URL of the Project-3 Web API
const API_URL = 'http://localhost:7132/api/v1';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  // POST /api/v1/users/login — returns JWT token
  login(data: LoginModel): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_URL}/users/login`, data);
  }

  // POST /api/v1/users/register — creates new participant account
  register(data: RegisterModel): Observable<any> {
    return this.http.post(`${API_URL}/users/register`, data);
  }

  // Store token and user info in browser's localStorage after login
  saveToken(token: string, role: string, email: string, name: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    localStorage.setItem('email', email);
    localStorage.setItem('userName', name);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getUserName(): string | null {
    return localStorage.getItem('userName');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Remove all user data — used on logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    localStorage.removeItem('userName');
  }
}