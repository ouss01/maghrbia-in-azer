import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quote-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [disabled]="disabled || loading"
      (click)="onClick()"
      class="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
      [class]="buttonClasses"
    >
      <svg 
        *ngIf="loading" 
        class="animate-spin h-5 w-5" 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <circle 
          class="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          stroke-width="4"
        ></circle>
        <path 
          class="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      
      <svg 
        *ngIf="!loading && showIcon" 
        class="w-5 h-5" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2"
      >
        <path d="M9 7h6m0 10h-6m-3-1v-2m0-4V8m0-3v2m0 4v2m3-6h6m-6 4h6m-6 4h6M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/>
      </svg>

      <span>{{ loading ? loadingText : text }}</span>
    </button>
  `
})
export class QuoteButtonComponent {
  @Input() text = 'Get Quote';
  @Input() loadingText = 'Processing...';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() showIcon = true;
  @Output() buttonClick = new EventEmitter<void>();

  get buttonClasses(): string {
    const baseClasses = 'disabled:opacity-50 disabled:cursor-not-allowed';
    const variantClasses = this.variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary/90'
      : 'bg-secondary text-white hover:bg-secondary/90';
    
    return `${baseClasses} ${variantClasses}`;
  }

  onClick() {
    if (!this.disabled && !this.loading) {
      this.buttonClick.emit();
    }
  }
}