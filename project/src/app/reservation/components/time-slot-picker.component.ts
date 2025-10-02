import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimeSlot {
  time: string;
  available: boolean;
  selected: boolean;
}

@Component({
  selector: 'app-time-slot-picker',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Available Time Slots</h3>
      
      <div class="grid grid-cols-3 gap-3">
        <button
          *ngFor="let slot of timeSlots"
          (click)="selectTimeSlot(slot)"
          [disabled]="!slot.available"
          [class]="getSlotClasses(slot)"
        >
          {{ slot.time }}
        </button>
      </div>

      <div *ngIf="!timeSlots.length" class="text-center py-4 text-gray-500">
        No available time slots for this date.
      </div>
    </div>
  `
})
export class TimeSlotPickerComponent {
  @Input() selectedDate: Date | null = null;
  @Output() timeSelected = new EventEmitter<string>();

  timeSlots: TimeSlot[] = [];

  ngOnChanges() {
    if (this.selectedDate) {
      this.generateTimeSlots();
    } else {
      this.timeSlots = [];
    }
  }

  generateTimeSlots() {
    // In a real application, these would be fetched from a service
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      slots.push({
        time,
        available: Math.random() > 0.3, // Randomly mark some slots as unavailable
        selected: false
      });
    }
    this.timeSlots = slots;
  }

  selectTimeSlot(slot: TimeSlot) {
    if (!slot.available) return;

    this.timeSlots.forEach(s => s.selected = false);
    slot.selected = true;
    this.timeSelected.emit(slot.time);
  }

  getSlotClasses(slot: TimeSlot): string {
    const baseClasses = 'py-2 px-4 rounded-lg text-sm font-medium transition-colors';

    if (!slot.available) {
      return `${baseClasses} bg-gray-100 text-gray-400 cursor-not-allowed`;
    }

    if (slot.selected) {
      return `${baseClasses} bg-primary text-white hover:bg-primary/90`;
    }

    return `${baseClasses} bg-gray-100 text-gray-900 hover:bg-gray-200`;
  }
}