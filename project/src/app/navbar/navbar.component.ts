import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 h-nav z-50 transition-all duration-300 rounded-b-nav"
         [class.shadow-lg]="isScrolled"
         [ngClass]="{
           'nav-gradient': !isScrolled,
           'bg-primary': isScrolled
         }">
      <div class="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">
        <!-- Logo/Brand -->
        <a routerLink="/" class="flex items-center">
          <img src="https://www.maghrebia.com.tn/images/logo.png"
               alt="Angular Logo"
               class="h-10 md:h-12 w-auto brightness-0 invert transition-transform duration-300"
               [class.scale-90]="isScrolled">
        </a>

        <!-- Mobile Menu Button -->
        <button class="md:hidden p-2 text-white hover:text-secondary transition-colors duration-300"
                (click)="toggleMenu()"
                [attr.aria-expanded]="isMenuOpen"
                aria-controls="primary-navigation">
          <span class="sr-only">Menu</span>
          <div class="w-6 h-6 relative">
            <span class="absolute top-0 left-0 w-full h-0.5 bg-current transition-transform duration-300"
                  [class.rotate-45]="isMenuOpen"
                  [class.top-2.5]="isMenuOpen"></span>
            <span class="absolute top-2.5 left-0 w-full h-0.5 bg-current transition-opacity duration-300"
                  [class.opacity-0]="isMenuOpen"></span>
            <span class="absolute top-5 left-0 w-full h-0.5 bg-current transition-transform duration-300"
                  [class.-rotate-45]="isMenuOpen"
                  [class.top-2.5]="isMenuOpen"></span>
          </div>
        </button>

        <!-- Navigation Links -->
        <div class="fixed md:static inset-x-0 top-nav bottom-0 bg-white/10 md:bg-transparent nav-blur md:backdrop-blur-none flex flex-col md:flex-row items-start md:items-center gap-8 p-8 md:p-0 transition-all duration-300 rounded-t-nav md:rounded-none"
             [class.translate-y-0]="isMenuOpen"
             [class.translate-y-full]="!isMenuOpen"
             [class.md:translate-y-0]="true"
             id="primary-navigation">
          <ul class="flex flex-col md:flex-row items-start md:items-center gap-8 w-full md:w-auto">
            <li><a routerLink="/" class="nav-link" [class.active]="isActive('/')">Home</a></li>
            <li><a routerLink="/features" class="nav-link" [class.active]="isActive('/features')">Features</a></li>
            <li><a routerLink="/about" class="nav-link" [class.active]="isActive('/about')">About</a></li>
            <li><a routerLink="/allContratsUser" class="nav-link" [class.active]="isActive('/allContratsUser')">Contract</a></li>
            <li><a routerLink="/partnership" class="nav-link" [class.active]="isActive('/partnership')">Partnership</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav-link {
      position: relative;
      color: white;
      padding: 0.5rem 0;
      transition: color 0.3s;
      &:hover {
        color: #93c5fd;
      }
      &.active {
        font-weight: 600;
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: white;
        }
      }
    }
  `]
})
export class NavbarComponent {
  isMenuOpen = false;
  isScrolled = false;
  router = inject(Router);

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }
}