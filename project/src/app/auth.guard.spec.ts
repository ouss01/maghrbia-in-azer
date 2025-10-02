import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authGuard } from './auth.guard';

describe('authGuard', () => {
  // Crée une fonction qui exécute le guard dans le contexte d'injection de TestBed
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  // Configure le module de test avant chaque test
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  // Test pour vérifier que le guard est bien créé
  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});