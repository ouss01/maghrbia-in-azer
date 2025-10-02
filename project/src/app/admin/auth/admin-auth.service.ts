import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private authenticated = false;
  constructor(private router: Router) {}

  // Token statique pour l'admin
  private static readonly ADMIN_USERNAME = 'admin';
  private static readonly ADMIN_PASSWORD = 'admin';
  private static readonly ADMIN_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTc0NDEzNjMyMiwiZXhwIjoxNzQ0MTM3NzYyfQ.G1MyXsETVXuzhAMbhK0UOwmmczZMEPXM0zxWWh9oo9o'; // Token statique

  login(username: string, password: string): boolean {
    // Vérification des identifiants statiques
    if (username === AdminAuthService.ADMIN_USERNAME && password === AdminAuthService.ADMIN_PASSWORD) {
      this.authenticated = true;
      localStorage.setItem('admin_token', AdminAuthService.ADMIN_TOKEN);  // Stocker le token dans localStorage
      return true;
    }
    return false;
  }


  getAdminUsername(): string {
    // Retourne le nom d’utilisateur fixe ou un nom stocké
    return 'admin'; // ou depuis localStorage plus tard
  }

  logout(): void {
    this.authenticated = false;
    localStorage.removeItem('admin_token');
    this.router.navigate(['/admin/adminlogin']);
  }

  isAuthenticated(): boolean {
    return this.authenticated || !!localStorage.getItem('admin_token');
  }

  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem('admin_token');
  }
}