import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="reservationForm" (ngSubmit)="onSubmit()" class="space-y-6">
      <div class="bg-white rounded-lg shadow p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-6">Personal Information</h3>

        <!-- Name Fields -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-medium text-gray-700">First Name</label>
            <input
              type="text"
              formControlName="firstName"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('firstName')"
            />
            <p *ngIf="isFieldInvalid('firstName')" class="mt-1 text-sm text-red-500">
              First name is required
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Last Name</label>
            <input
              type="text"
              formControlName="lastName"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('lastName')"
            />
            <p *ngIf="isFieldInvalid('lastName')" class="mt-1 text-sm text-red-500">
              Last name is required
            </p>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              formControlName="email"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('email')"
            />
            <p *ngIf="isFieldInvalid('email')" class="mt-1 text-sm text-red-500">
              Please enter a valid email address
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              formControlName="phone"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('phone')"
            />
            <p *ngIf="isFieldInvalid('phone')" class="mt-1 text-sm text-red-500">
              Please enter a valid phone number
            </p>
          </div>
        </div>

        <!-- Notes -->
        <div>
          <label class="block text-sm font-medium text-gray-700">Special Requests/Notes</label>
          <textarea
            formControlName="notes"
            rows="3"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
          ></textarea>
        </div>

        <!-- Terms -->
        <div class="mt-6">
          <div class="flex items-start">
            <input
              type="checkbox"
              formControlName="terms"
              class="mt-1 rounded text-primary focus:ring-primary"
              [class.border-red-500]="isFieldInvalid('terms')"
            />
            <label class="ml-2 block text-sm text-gray-600">
              I agree to the <a href="#" class="text-primary hover:underline">Terms and Conditions</a>
            </label>
          </div>
          <p *ngIf="isFieldInvalid('terms')" class="mt-1 text-sm text-red-500">
            You must accept the terms and conditions
          </p>
        </div>

        <!-- Submit Button -->
        <div class="mt-6">
          <button
            type="submit"
            [disabled]="reservationForm.invalid || loading"
            class="w-full bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <svg *ngIf="loading" class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            {{ loading ? 'Confirming Reservation...' : 'Confirm Reservation' }}
          </button>
        </div>
      </div>
    </form>
  `
})
export class ReservationFormComponent {
  @Input() selectedDate: Date | null = null;
  @Input() selectedTime: string | null = null;

  reservationForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.reservationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      notes: [''],
      terms: [false, Validators.requiredTrue]
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.reservationForm.get(field);
    return Boolean(control?.invalid && (control?.dirty || control?.touched));
  }

  onSubmit() {
    if (this.reservationForm.valid && this.selectedDate && this.selectedTime) {
      this.loading = true;
      
      // Simulate API call
      setTimeout(() => {
        console.log('Reservation submitted:', {
          ...this.reservationForm.value,
          date: this.selectedDate,
          time: this.selectedTime
        });
        this.loading = false;
        this.router.navigate(['/reservation/confirmed']);
      }, 1500);
    } else {
      Object.keys(this.reservationForm.controls).forEach(key => {
        const control = this.reservationForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }
}