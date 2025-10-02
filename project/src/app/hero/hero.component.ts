import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="relative h-[600px] md:h-[700px] w-full overflow-hidden">
      <!-- Background Image -->
      <div 
        class="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style="background-image: url('https://www.maghrebia.com.tn/images/banniere/66.jpg')"
      ></div>

      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-l from-primary/90 to-secondary/40"></div>

      <!-- Content -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-32 md:pt-40">
        <h1 class="text-4xl md:text-5xl font-bold text-white leading-tight max-w-2xl">
          Protect What Matters Most with Confidence
        </h1>
        
        <p class="text-lg md:text-xl text-white/90 mt-6 max-w-xl">
          Comprehensive insurance solutions tailored to safeguard your future and give you peace of mind.
        </p>

        <div class="mt-8 flex flex-col md:flex-row gap-4">
          <button 
            routerLink="/quote"
            class="flex items-center justify-center gap-2 px-8 py-3 bg-secondary text-white font-semibold rounded-full hover:bg-secondary/90 transition-colors duration-300"
          >
            Get Quote
            <svg 
              class="w-5 h-5" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              stroke-width="2" 
              stroke-linecap="round" 
              stroke-linejoin="round"
            >
              <path d="M5 12h14m-7-7l7 7-7 7"/>
            </svg>
          </button>

          <button 
            (click)="navigateToReservation()"
            class="flex items-center justify-center gap-2 px-8 py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-primary/90 hover:text-white transition-colors duration-300"
          >
            Make Reservation
            <svg 
              class="w-5 h-5" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              stroke-width="2" 
              stroke-linecap="round" 
              stroke-linejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `
})
export class HeroComponent {
  constructor(private router: Router) {}

  navigateToReservation() {
    this.router.navigate(['/reservation']);
  }
}