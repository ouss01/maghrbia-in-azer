import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-reservation-confirmed',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md mx-auto">
        <!-- Success Card -->
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
          <!-- Success Icon -->
          <div class="bg-gradient-to-r from-primary to-secondary p-6">
            <div class="flex justify-center">
              <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                <svg class="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 13l4 4L19 7"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="p-6 text-center">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">
              Reservation Confirmed!
            </h2>
            <p class="text-gray-600 mb-6">
              Your consultation has been successfully scheduled. We'll send you a confirmation email with all the details.
            </p>

            <!-- Reservation Details -->
            <div class="bg-gray-50 rounded-lg p-4 mb-6">
              <div class="space-y-2">
                <div>
                  <span class="text-sm text-gray-500">Date</span>
                  <p class="font-medium text-gray-900">March 15, 2025</p>
                </div>
                <div>
                  <span class="text-sm text-gray-500">Time</span>
                  <p class="font-medium text-gray-900">10:00 AM</p>
                </div>
                <div>
                  <span class="text-sm text-gray-500">Location</span>
                  <p class="font-medium text-gray-900">Virtual Consultation</p>
                </div>
              </div>
            </div>

            <!-- Return Button -->
            <button
              routerLink="/"
              class="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Return to Home
            </button>
          </div>
        </div>

        <!-- Additional Info -->
        <div class="mt-6 text-center text-sm text-gray-500">
          Need to make changes? <a href="#" class="text-primary hover:underline">Contact Support</a>
        </div>
      </div>
    </div>
  `
})
export class ReservationConfirmedComponent {}