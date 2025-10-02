import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-background">
        <div class="login-overlay"></div>
        <div class="login-pattern"></div>
      </div>
      
      <div class="login-card">
        <div class="logo-container">
          <img 
            src="https://www.maghrebia.com.tn/images/logo.png" 
            alt="Maghrebia Assurance" 
            class="logo"
          />
          <div class="logo-glow"></div>
        </div>

        <h1 class="login-title">Espace Administrateur</h1>
        <p class="login-subtitle">Accédez au panneau de gestion</p>

        <div *ngIf="error" class="error-message">
          <svg class="error-icon" viewBox="0 0 24 24">
            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>{{ error }}</span>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
          <div class="form-group">
            <label class="form-label">Identifiant</label>
            <input
              type="text"
              formControlName="username"
              class="form-input"
              [class.input-error]="loginForm.get('username')?.touched && loginForm.get('username')?.invalid"
              placeholder="Entrez votre nom d'utilisateur"
            />
            <div *ngIf="loginForm.get('username')?.touched && loginForm.get('username')?.invalid" class="error-text">
              L'identifiant est requis
            </div>
          </div>
          
          <div class="form-group">
            <label class="form-label">Mot de passe</label>
            <input
              type="password"
              formControlName="password"
              class="form-input"
              [class.input-error]="loginForm.get('password')?.touched && loginForm.get('password')?.invalid"
              placeholder="Entrez votre mot de passe"
            />
            <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" class="error-text">
              Le mot de passe est requis
            </div>
          </div>

          <button
            type="submit"
            [disabled]="loginForm.invalid || isLoading"
            class="login-button"
          >
            <span *ngIf="!isLoading">Se connecter</span>
            <span *ngIf="isLoading">Connexion en cours...</span>
          </button>
        </form>
      </div>

      <div class="decorative-circle circle-1"></div>
      <div class="decorative-circle circle-2"></div>
      <div class="decorative-circle circle-3"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      position: relative;
      overflow: hidden;
    }
    .login-background {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80') center/cover no-repeat;
      z-index: -2;
    }
    .login-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(0, 74, 141, 0.9) 0%, rgba(0, 42, 80, 0.95) 100%);
      z-index: -1;
    }
    .login-pattern {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      z-index: -1;
    }
    .login-card {
      width: 100%;
      max-width: 480px;
      padding: 50px 40px;
      border-radius: 16px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      margin: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
    }
    .login-card::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
      z-index: 0;
    }
    .logo-container {
      text-align: center;
      margin-bottom: 30px;
      position: relative;
    }
    .logo {
      max-width: 180px;
      height: auto;
      filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
      position: relative;
      z-index: 1;
    }
    .logo-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100px;
      height: 100px;
      background: radial-gradient(circle, rgba(0,119,182,0.3) 0%, rgba(0,119,182,0) 70%);
      border-radius: 50%;
      z-index: 0;
    }
    .login-title {
      font-size: 28px;
      font-weight: 600;
      color: #2d3748;
      margin-bottom: 8px;
      text-align: center;
      letter-spacing: -0.5px;
    }
    .login-subtitle {
      color: #718096;
      font-size: 15px;
      font-weight: 400;
      text-align: center;
      margin-bottom: 30px;
    }
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .form-group {
      position: relative;
    }
    .form-label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 500;
      color: #4a5568;
    }
    .form-input {
      width: 100%;
      padding: 14px 16px;
      border-radius: 8px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      font-size: 15px;
      transition: all 0.3s ease;
      background-color: rgba(255, 255, 255, 0.8);
    }
    .form-input:focus {
      outline: none;
      border-color: #0077b6;
      box-shadow: 0 0 0 3px rgba(0, 119, 182, 0.1);
    }
    .form-input::placeholder {
      color: #a0aec0;
    }
    .input-error {
      border-color: #e53e3e;
    }
    .error-text {
      color: #e53e3e;
      font-size: 13px;
      margin-top: 6px;
    }
    .login-button {
      width: 100%;
      height: 52px;
      font-size: 16px;
      font-weight: 600;
      margin-top: 10px;
      border-radius: 8px;
      background: linear-gradient(135deg, #0077b6 0%, #005b8c 100%);
      color: white;
      border: none;
      box-shadow: 0 4px 6px rgba(0, 119, 182, 0.2);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
      z-index: 1;
      cursor: pointer;
    }
    .login-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0, 119, 182, 0.3);
    }
    .login-button:disabled {
      background: #cbd5e0;
      transform: none;
      box-shadow: none;
      cursor: not-allowed;
    }
    .login-button::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #005b8c 0%, #0077b6 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
      z-index: -1;
    }
    .login-button:hover::before {
      opacity: 1;
    }
    .error-message {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #e53e3e;
      font-size: 14px;
      margin-bottom: 20px;
      padding: 12px;
      background-color: rgba(229, 62, 62, 0.1);
      border-radius: 8px;
      border-left: 4px solid #e53e3e;
    }
    .error-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }
    .decorative-circle {
      position: absolute;
      border-radius: 50%;
      z-index: -1;
      filter: blur(40px);
      opacity: 0.15;
    }
    .circle-1 {
      width: 300px;
      height: 300px;
      background: #0077b6;
      top: -100px;
      left: -100px;
    }
    .circle-2 {
      width: 200px;
      height: 200px;
      background: #38a169;
      bottom: -50px;
      right: -50px;
    }
    .circle-3 {
      width: 150px;
      height: 150px;
      background: #d69e2e;
      top: 50%;
      right: 10%;
    }
    @media (max-width: 768px) {
      .login-card {
        padding: 40px 25px;
        margin: 15px;
        max-width: 90%;
      }
      .login-title {
        font-size: 24px;
      }
      .decorative-circle {
        display: none;
      }
    }
    @media (max-width: 480px) {
      .login-card {
        padding: 30px 20px;
      }
      .login-title {
        font-size: 22px;
      }
    }
  `]
})
export class AdminLoginComponent {
  loginForm: FormGroup;
  error: string = '';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.error = '';
      
      // Simuler une connexion réussie sans vérification
      setTimeout(() => {
        this.isLoading = false;
        this.router.navigate(['/admin/allContrats']);
      }, 1000);
    } else {
      Object.keys(this.loginForm.controls).forEach(key => {
        const control = this.loginForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }
}