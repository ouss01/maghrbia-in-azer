import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  title: string;
  completed: boolean;
  current: boolean;
}

@Component({
  selector: 'app-quote-progress',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full">
      <!-- Progress Bar -->
      <div class="relative pt-1">
        <div class="flex mb-2 items-center justify-between">
          <div class="text-right">
            <span class="text-xs font-semibold inline-block text-primary">
              {{ currentStep }}/{{ totalSteps }}
            </span>
          </div>
        </div>
        <div class="overflow-hidden h-2 mb-4 text-xs flex rounded bg-primary/20">
          <div
            [style.width.%]="progress"
            class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary transition-all duration-500"
          ></div>
        </div>
      </div>

      <!-- Steps -->
      <div class="flex justify-between">
        <div
          *ngFor="let step of steps; let i = index"
          class="flex items-center"
        >
          <div
            class="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300"
            [class]="getStepClasses(step)"
          >
            <span *ngIf="step.completed" class="text-white">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 13l4 4L19 7"/>
              </svg>
            </span>
            <span *ngIf="!step.completed" [class]="step.current ? 'text-white' : 'text-gray-500'">
              {{ i + 1 }}
            </span>
          </div>
          <span 
            class="ml-2 text-sm transition-all duration-300"
            [class]="getTextClasses(step)"
          >
            {{ step.title }}
          </span>
        </div>
      </div>
    </div>
  `
})
export class QuoteProgressComponent {
  @Input() currentStep = 1;
  @Input() totalSteps = 4;
  @Input() steps: Step[] = [
    { title: 'Personal Info', completed: false, current: true },
    { title: 'Insurance Type', completed: false, current: false },
    { title: 'Coverage', completed: false, current: false },
    { title: 'Summary', completed: false, current: false }
  ];

  get progress(): number {
    return ((this.currentStep - 1) / (this.totalSteps - 1)) * 100;
  }

  getStepClasses(step: Step): string {
    if (step.completed) {
      return 'bg-primary';
    }
    if (step.current) {
      return 'bg-primary';
    }
    return 'bg-gray-200';
  }

  getTextClasses(step: Step): string {
    if (step.completed || step.current) {
      return 'text-primary font-medium';
    }
    return 'text-gray-500';
  }
}