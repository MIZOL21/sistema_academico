import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  login(usuario: string, contrasena: string): boolean {
    if (usuario === 'admin' && contrasena === '12345') {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userName', 'Admin User');
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('isAuthenticated');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }

  getUserName(): string {
    return localStorage.getItem('userName') || 'Usuario';
  }

  updateUserName(name: string): void {
    localStorage.setItem('userName', name);
  }
}
