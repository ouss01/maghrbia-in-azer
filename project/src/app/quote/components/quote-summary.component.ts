import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuoteButtonComponent } from './quote-button.component';
import { QuoteCalculation } from '../models/quote.model';

@Component({
  selector: 'app-quote-summary',
  standalone: true,
  imports: [CommonModule, FormsModule, QuoteButtonComponent],
  template: `
    <div class="space-y-8">
      <!-- Premium Summary -->
      <div class="bg-primary/5 rounded-xl p-6">
        <div class="text-center">
          <h3 class="text-xl font-semibold text-gray-900">Your Premium</h3>
          <div class="mt-4">
            <div class="text-3xl font-bold text-primary">
              {{ calculation.monthlyPremium | number:'1.2-2' }}
              <span class="text-lg font-medium text-gray-600">/month</span>
            </div>
            <div class="mt-1 text-sm text-gray-600">
              or {{ calculation.yearlyPremium | number:'1.2-2' }} annually
            </div>
          </div>
        </div>

        <div class="mt-6 space-y-3">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Base Premium</span>
            <span class="font-medium">{{ calculation.coverageBreakdown.basePremium | number:'1.2-2' }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Additional Coverage</span>
            <span class="font-medium">{{ calculation.coverageBreakdown.additionalCoverage | number:'1.2-2' }}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Discounts</span>
            <span class="font-medium text-green-600">-{{ calculation.coverageBreakdown.discounts | number:'1.2-2' }}</span>
          </div>
        </div>
      </div>

      <!-- Coverage Details -->
      <div class="space-y-6">
        <h3 class="text-lg font-semibold text-gray-900">Coverage Details</h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-4 bg-gray-50 rounded-lg">
            <div class="text-sm text-gray-600">Coverage Amount</div>
            <div class="mt-1 font-semibold">{{ coverageAmount | number }}</div>
          </div>

          <div class="p-4 bg-gray-50 rounded-lg">
            <div class="text-sm text-gray-600">Deductible</div>
            <div class="mt-1 font-semibold">{{ deductible | number }}</div>
          </div>
        </div>

        <div *ngIf="additionalCoverage.length > 0">
          <div class="text-sm text-gray-600 mb-2">Additional Coverage</div>
          <div class="space-y-2">
            <div
              *ngFor="let coverage of additionalCoverage"
              class="flex items-center gap-2 text-sm"
            >
              <svg class="w-5 h-5 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 13l4 4L19 7"/>
              </svg>
              <span>{{ coverage }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Savings Opportunities -->
      <div *ngIf="calculation.savingsOpportunities?.length">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">
          Ways to Save More
        </h3>
        <div class="space-y-3">
          <div
            *ngFor="let opportunity of calculation.savingsOpportunities"
            class="flex items-start gap-3 p-4 bg-blue-50 rounded-lg"
          >
            <svg class="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            <span class="text-blue-900">{{ opportunity }}</span>
          </div>
        </div>
      </div>

      <!-- Terms and Conditions -->
      <div class="border-t pt-6">
        <div class="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            [(ngModel)]="termsAccepted"
            class="mt-1 rounded text-primary focus:ring-primary"
          />
          <label for="terms" class="text-sm text-gray-600">
            I have read and agree to the <a href="#" class="text-primary hover:underline">Terms and Conditions</a> and <a href="#" class="text-primary hover:underline">Privacy Policy</a>
          </label>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-between pt-6">
        <app-quote-button
          text="Back"
          variant="secondary"
          [showIcon]="false"
          (buttonClick)="onBack()"
        ></app-quote-button>

        <div class="space-x-4">
          <app-quote-button
            text="Download Quote"
            variant="secondary"
            (buttonClick)="onDownload()"
          ></app-quote-button>

          <app-quote-button
            text="Purchase Policy"
            [disabled]="!termsAccepted"
            (buttonClick)="onPurchase()"
          ></app-quote-button>
        </div>
      </div>
    </div>
  `
})
export class QuoteSummaryComponent {
  @Output() back = new EventEmitter<void>();
  @Output() download = new EventEmitter<void>();
  @Output() purchase = new EventEmitter<void>();

  calculation: QuoteCalculation = {
    monthlyPremium: 199.99,
    yearlyPremium: 2399.88,
    coverageBreakdown: {
      basePremium: 2000,
      additionalCoverage: 600,
      discounts: 200.12
    },
    savingsOpportunities: [
      'Bundle multiple insurance types for up to 15% savings',
      'Install security systems for additional discounts',
      'Complete our safe driver course for reduced premiums'
    ]
  };

  coverageAmount = 500000;
  deductible = 1000;
  additionalCoverage = [
    'Accident Forgiveness',
    'Roadside Assistance'
  ];

  termsAccepted = false;

  onBack() {
    this.back.emit();
  }

  onDownload() {
    this.download.emit();
  }

  onPurchase() {
    this.purchase.emit();
  }
}