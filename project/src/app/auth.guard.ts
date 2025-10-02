import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router); // Injecter le Router

  // Vérifier si l'utilisateur est connecté (par exemple, en vérifiant la présence d'un token)
  const token = localStorage.getItem('authToken');

  if (token) {
    return true; // Autoriser l'accès à la route
  } else {
    router.navigate(['/login']); // Rediriger vers la page de login
    return false; // Bloquer l'accès à la route
  }
};