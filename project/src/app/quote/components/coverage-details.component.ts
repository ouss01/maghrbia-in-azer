import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuoteButtonComponent } from './quote-button.component';

@Component({
  selector: 'app-coverage-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuoteButtonComponent],
  template: `
    <form [formGroup]="coverageForm" class="space-y-8">
      <!-- Coverage Amount -->
      <div>
        <div class="flex justify-between items-center mb-2">
          <label class="block text-sm font-medium text-gray-700">
            Coverage Amount
          </label>
          <span class="text-lg font-semibold text-primary">
            {{ coverageForm.get('coverageAmount')?.value | number }}
          </span>
        </div>
        <input
          type="range"
          formControlName="coverageAmount"
          [min]="minCoverage"
          [max]="maxCoverage"
          step="10000"
          class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div class="flex justify-between mt-1 text-sm text-gray-600">
          <span>{{ minCoverage | number }}</span>
          <span>{{ maxCoverage | number }}</span>
        </div>
      </div>

      <!-- Deductible -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Deductible
        </label>
        <div class="grid grid-cols-3 gap-4">
          <button
            *ngFor="let option of deductibleOptions"
            type="button"
            (click)="selectDeductible(option)"
            [class]="'p-4 text-center border-2 rounded-lg transition-all ' +
              (coverageForm.get('deductible')?.value === option
                ? 'border-primary bg-primary/5'
                : 'border-gray-200 hover:border-primary/50')"
          >
            <div class="font-semibold">{{ option | number }}</div>
            <div class="text-sm text-gray-600 mt-1">
              {{ getDeductibleLabel(option) }}
            </div>
          </button>
        </div>
      </div>

      <!-- Additional Coverage -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Additional Coverage
        </label>
        <div class="space-y-3">
          <div
            *ngFor="let option of additionalCoverageOptions"
            class="flex items-start p-4 border-2 border-gray-200 rounded-lg"
          >
            <input
              type="checkbox"
              [id]="option.id"
              [formControlName]="option.id"
              class="mt-1 rounded text-primary focus:ring-primary"
            />
            <label [for]="option.id" class="ml-3">
              <div class="font-medium">{{ option.title }}</div>
              <div class="text-sm text-gray-600">{{ option.description }}</div>
              <div class="text-sm text-primary font-medium mt-1">
                +{{ option.price | number }}/month
              </div>
            </label>
          </div>
        </div>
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
          (buttonClick)="onContinue()"
        ></app-quote-button>
      </div>
    </form>
  `
})
export class CoverageDetailsComponent implements OnInit {
  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<any>();

  coverageForm: FormGroup;
  minCoverage = 100000;
  maxCoverage = 1000000;

  deductibleOptions = [500, 1000, 2000];

  additionalCoverageOptions = [
    {
      id: 'accidentForgiveness',
      title: 'Accident Forgiveness',
      description: 'Your rates won\'t go up after your first accident.',
      price: 25
    },
    {
      id: 'roadside',
      title: 'Roadside Assistance',
      description: '24/7 help with towing, flat tires, and more.',
      price: 15
    },
    {
      id: 'rentalCar',
      title: 'Rental Car Coverage',
      description: 'Covers the cost of a rental while your car is being repaired.',
      price: 20
    }
  ];

  constructor(private fb: FormBuilder) {
    this.coverageForm = this.fb.group({
      coverageAmount: [this.minCoverage, Validators.required],
      deductible: [1000, Validators.required],
      accidentForgiveness: [false],
      roadside: [false],
      rentalCar: [false]
    });
  }

  ngOnInit() {
    // Initialize form with any saved values
  }

  selectDeductible(amount: number) {
    this.coverageForm.patchValue({ deductible: amount });
  }

  getDeductibleLabel(amount: number): string {
    switch (amount) {
      case 500:
        return 'Higher Premium';
      case 1000:
        return 'Recommended';
      case 2000:
        return 'Lower Premium';
      default:
        return '';
    }
  }

  onBack() {
    this.back.emit();
  }

  onContinue() {
    if (this.coverageForm.valid) {
      this.continue.emit(this.coverageForm.value);
    }
  }
}