import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuoteButtonComponent } from './quote-button.component';
import { InsuranceOption, InsuranceType } from '../models/quote.model';

@Component({
  selector: 'app-insurance-type-selection',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuoteButtonComponent],
  template: `
    <div class="space-y-6">
      <!-- Insurance Type Selection -->
      <div *ngIf="!selectedOption" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          *ngFor="let option of insuranceOptions"
          (click)="selectOption(option)"
          class="p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 border-gray-200 hover:border-primary/50"
        >
          <div class="flex items-start gap-4">
            <div class="p-3 rounded-lg bg-gray-100">
              <svg
                class="w-6 h-6 text-gray-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path [attr.d]="option.icon"/>
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900">{{ option.title }}</h3>
              <p class="mt-1 text-sm text-gray-600">{{ option.description }}</p>
              <div class="mt-2 text-sm text-primary font-medium">
                Starting from {{ option.basePrice | number }}/month
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Car Insurance Questions -->
      <div *ngIf="selectedOption?.type === 'car'" class="space-y-8">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900">Car Details</h3>
          <button
            (click)="backToSelection()"
            class="text-gray-500 hover:text-gray-700 transition-colors"
          >
            Change Insurance Type
          </button>
        </div>

        <form [formGroup]="carForm" class="space-y-6">
          <!-- Vehicle Information -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700">Vehicle Make</label>
              <input
                type="text"
                formControlName="make"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                placeholder="e.g., Toyota"
              />
              <p *ngIf="carForm.get('make')?.touched && carForm.get('make')?.invalid" class="mt-1 text-sm text-red-500">
                Vehicle make is required
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Vehicle Model</label>
              <input
                type="text"
                formControlName="model"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                placeholder="e.g., Camry"
              />
              <p *ngIf="carForm.get('model')?.touched && carForm.get('model')?.invalid" class="mt-1 text-sm text-red-500">
                Vehicle model is required
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Year</label>
              <input
                type="number"
                formControlName="year"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                placeholder="e.g., 2022"
              />
              <p *ngIf="carForm.get('year')?.touched && carForm.get('year')?.invalid" class="mt-1 text-sm text-red-500">
                Valid year is required (1990-present)
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Vehicle Value</label>
              <input
                type="number"
                formControlName="value"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                placeholder="Estimated value"
              />
              <p *ngIf="carForm.get('value')?.touched && carForm.get('value')?.invalid" class="mt-1 text-sm text-red-500">
                Vehicle value is required
              </p>
            </div>
          </div>

          <!-- Usage Information -->
          <div class="space-y-6">
            <h4 class="text-md font-medium text-gray-900">Usage Information</h4>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700">Annual Mileage</label>
                <input
                  type="number"
                  formControlName="annualMileage"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                  placeholder="Miles per year"
                />
                <p *ngIf="carForm.get('annualMileage')?.touched && carForm.get('annualMileage')?.invalid" class="mt-1 text-sm text-red-500">
                  Annual mileage is required
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700">Primary Use</label>
                <select
                  formControlName="primaryUse"
                  class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
                >
                  <option value="">Select primary use</option>
                  <option value="personal">Personal</option>
                  <option value="commuting">Commuting</option>
                  <option value="business">Business</option>
                </select>
                <p *ngIf="carForm.get('primaryUse')?.touched && carForm.get('primaryUse')?.invalid" class="mt-1 text-sm text-red-500">
                  Primary use is required
                </p>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Parking Location</label>
              <select
                formControlName="parkingLocation"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              >
                <option value="">Select parking location</option>
                <option value="garage">Private Garage</option>
                <option value="driveway">Driveway</option>
                <option value="street">Street</option>
                <option value="carport">Carport</option>
                <option value="parking_lot">Parking Lot</option>
              </select>
              <p *ngIf="carForm.get('parkingLocation')?.touched && carForm.get('parkingLocation')?.invalid" class="mt-1 text-sm text-red-500">
                Parking location is required
              </p>
            </div>
          </div>

          <!-- Safety Features -->
          <div class="space-y-4">
            <h4 class="text-md font-medium text-gray-900">Safety Features</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div *ngFor="let feature of safetyFeatures" class="flex items-center">
                <input
                  [formControlName]="feature.id"
                  type="checkbox"
                  class="rounded text-primary focus:ring-primary"
                />
                <label [for]="feature.id" class="ml-2 block text-sm text-gray-700">
                  {{ feature.label }}
                </label>
              </div>
            </div>
          </div>

          <!-- Previous Claims -->
          <div class="space-y-4">
            <h4 class="text-md font-medium text-gray-900">Claims History</h4>
            <div>
              <label class="block text-sm font-medium text-gray-700">Number of Claims (Last 3 Years)</label>
              <select
                formControlName="previousClaims"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
              >
                <option value="0">No Claims</option>
                <option value="1">1 Claim</option>
                <option value="2">2 Claims</option>
                <option value="3">3 or More Claims</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      <!-- Navigation Buttons -->
      <div class="flex justify-between pt-6">
        <app-quote-button
          text="Back"
          variant="secondary"
          [showIcon]="false"
          (buttonClick)="onBack()"
        ></app-quote-button>

        <app-quote-button
          text="Continue"
          [disabled]="!canContinue"
          (buttonClick)="onContinue()"
        ></app-quote-button>
      </div>
    </div>
  `
})
export class InsuranceTypeSelectionComponent {
  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<any>();

  selectedOption: InsuranceOption | null = null;
  carForm: FormGroup;

  safetyFeatures = [
    { id: 'antiLockBrakes', label: 'Anti-lock Brakes (ABS)' },
    { id: 'airbags', label: 'Airbags' },
    { id: 'antitheft', label: 'Anti-theft System' },
    { id: 'backupCamera', label: 'Backup Camera' },
    { id: 'blindSpot', label: 'Blind Spot Detection' },
    { id: 'laneDeparture', label: 'Lane Departure Warning' },
    { id: 'automaticBraking', label: 'Automatic Emergency Braking' },
    { id: 'adaptiveCruise', label: 'Adaptive Cruise Control' }
  ];

  insuranceOptions: InsuranceOption[] = [
    {
      id: 'health',
      type: 'health',
      title: 'Health Insurance',
      description: 'Comprehensive health coverage for you and your family, ensuring access to quality healthcare.',
      icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
      minCoverage: 50000,
      maxCoverage: 1000000,
      basePrice: 199
    },
    {
      id: 'car',
      type: 'car',
      title: 'Car Insurance',
      description: 'Protection for your vehicle with flexible coverage options and competitive rates.',
      icon: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0',
      minCoverage: 25000,
      maxCoverage: 500000,
      basePrice: 149
    },
    {
      id: 'home',
      type: 'home',
      title: 'Home Insurance',
      description: 'Protect your home and belongings with comprehensive coverage against damage and theft.',
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
      minCoverage: 100000,
      maxCoverage: 2000000,
      basePrice: 299
    },
    {
      id: 'life',
      type: 'life',
      title: 'Life Insurance',
      description: 'Secure your family\'s future with our life insurance plans, providing financial protection.',
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      minCoverage: 100000,
      maxCoverage: 5000000,
      basePrice: 249
    }
  ];

  constructor(private fb: FormBuilder) {
    this.carForm = this.fb.group({
      make: ['', Validators.required],
      model: ['', Validators.required],
      year: ['', [Validators.required, Validators.min(1990), Validators.max(new Date().getFullYear() + 1)]],
      value: ['', [Validators.required, Validators.min(0)]],
      annualMileage: ['', [Validators.required, Validators.min(0)]],
      primaryUse: ['', Validators.required],
      parkingLocation: ['', Validators.required],
      previousClaims: ['0'],
      ...this.safetyFeatures.reduce((acc, feature) => ({
        ...acc,
        [feature.id]: [false]
      }), {})
    });
  }

  get canContinue(): boolean {
    if (!this.selectedOption) return false;
    if (this.selectedOption.type === 'car') {
      return this.carForm.valid;
    }
    return true;
  }

  selectOption(option: InsuranceOption) {
    this.selectedOption = option;
  }

  backToSelection() {
    this.selectedOption = null;
    this.carForm.reset();
  }

  onBack() {
    if (this.selectedOption) {
      this.backToSelection();
    } else {
      this.back.emit();
    }
  }

  onContinue() {
    if (this.selectedOption?.type === 'car') {
      if (this.carForm.valid) {
        this.continue.emit({
          ...this.selectedOption,
          vehicleDetails: this.carForm.value
        });
      } else {
        Object.keys(this.carForm.controls).forEach(key => {
          const control = this.carForm.get(key);
          if (control) {
            control.markAsTouched();
          }
        });
      }
    } else if (this.selectedOption) {
      this.continue.emit(this.selectedOption);
    }
  }
}