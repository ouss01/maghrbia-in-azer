import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuoteButtonComponent } from './quote-button.component';

@Component({
  selector: 'app-personal-info-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuoteButtonComponent],
  template: `
    <form [formGroup]="personalInfoForm" class="space-y-6">
      <!-- Name Fields -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      <!-- Date of Birth -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Date of Birth</label>
        <input
          type="date"
          formControlName="dateOfBirth"
          class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
          [class.border-red-500]="isFieldInvalid('dateOfBirth')"
        />
        <p *ngIf="isFieldInvalid('dateOfBirth')" class="mt-1 text-sm text-red-500">
          Please enter your date of birth
        </p>
      </div>

      <!-- Address -->
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Street Address</label>
          <input
            type="text"
            formControlName="street"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            [class.border-red-500]="isFieldInvalid('street')"
          />
          <p *ngIf="isFieldInvalid('street')" class="mt-1 text-sm text-red-500">
            Street address is required
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="col-span-2">
            <label class="block text-sm font-medium text-gray-700">City</label>
            <input
              type="text"
              formControlName="city"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('city')"
            />
            <p *ngIf="isFieldInvalid('city')" class="mt-1 text-sm text-red-500">
              City is required
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">State</label>
            <input
              type="text"
              formControlName="state"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('state')"
            />
            <p *ngIf="isFieldInvalid('state')" class="mt-1 text-sm text-red-500">
              State is required
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">ZIP Code</label>
            <input
              type="text"
              formControlName="zipCode"
              class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              [class.border-red-500]="isFieldInvalid('zipCode')"
            />
            <p *ngIf="isFieldInvalid('zipCode')" class="mt-1 text-sm text-red-500">
              ZIP code is required
            </p>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end">
        <app-quote-button
          text="Continue"
          [loading]="loading"
          [disabled]="personalInfoForm.invalid"
          (buttonClick)="onSubmit()"
        ></app-quote-button>
      </div>
    </form>
  `
})
export class PersonalInfoFormComponent implements OnInit {
  @Output() formSubmit = new EventEmitter<any>();
  personalInfoForm: FormGroup;
  loading = false;

  constructor(private fb: FormBuilder) {
    this.personalInfoForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      dateOfBirth: ['', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{5}$')]]
    });
  }

  ngOnInit() {}

  isFieldInvalid(field: string): boolean {
    const control = this.personalInfoForm.get(field);
    return Boolean(control?.invalid && (control?.dirty || control?.touched));
  }

  onSubmit() {
    if (this.personalInfoForm.valid) {
      this.loading = true;
      
      // Format the form data
      const formData = {
        ...this.personalInfoForm.value,
        address: {
          street: this.personalInfoForm.value.street,
          city: this.personalInfoForm.value.city,
          state: this.personalInfoForm.value.state,
          zipCode: this.personalInfoForm.value.zipCode
        }
      };

      // Remove individual address fields from root
      delete formData.street;
      delete formData.city;
      delete formData.state;
      delete formData.zipCode;

      // Emit the formatted data
      this.formSubmit.emit(formData);

      // Reset loading after a short delay
      setTimeout(() => {
        this.loading = false;
      }, 500);
    } else {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.personalInfoForm.controls).forEach(key => {
        const control = this.personalInfoForm.get(key);
        if (control) {
          control.markAsTouched();
        }
      });
    }
  }
}