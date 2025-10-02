import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { NavigationEnd, provideRouter, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { HttpClientModule } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';  // Importer FormsModule ici

// Import de ton composant de navigation
import { NavbarComponent } from './app/navbar/navbar.component';
// Import de la configuration de tes routes
import { routes } from './app/app.routes';
import { MailComponent } from './app/admin/contrat/mail';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,      // Pour afficher le contenu de tes routes
    NavbarComponent,   // Composant de la barre de navigation
    FormsModule,       // Ajouter FormsModule ici pour pouvoir utiliser ngModel
    HttpClientModule,  // Ajout de HttpClientModule
          // Assure-toi d'ajouter MailComponent ici si nécessaire
  ],
  template: `
    <app-navbar *ngIf="!isAdminRoute"></app-navbar>
    <router-outlet></router-outlet>
  `
})
export class App {
  isAdminRoute = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isAdminRoute = event.url.startsWith('/admin');
      }
    });
  }
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule) // <-- Ajout de HttpClientModule ici
  ]
});
