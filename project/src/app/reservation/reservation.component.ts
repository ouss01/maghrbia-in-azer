import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarComponent } from './components/calendar.component';
import { TimeSlotPickerComponent } from './components/time-slot-picker.component';
import { ReservationFormComponent } from './components/reservation-form.component';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [
    CommonModule,
    CalendarComponent,
    TimeSlotPickerComponent,
    ReservationFormComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 pt-32 pb-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h1 class="text-3xl font-bold text-gray-900">Schedule a Consultation</h1>
          <p class="mt-4 text-lg text-gray-600">
            Book a meeting with our insurance experts to discuss your needs
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Calendar and Time Slots -->
          <div class="space-y-8">
            <app-calendar
              [selectedDate]="selectedDate"
              (dateSelected)="onDateSelected($event)"
            ></app-calendar>

            <app-time-slot-picker
              *ngIf="selectedDate"
              [selectedDate]="selectedDate"
              (timeSelected)="onTimeSelected($event)"
            ></app-time-slot-picker>
          </div>

          <!-- Reservation Form -->
          <div>
            <app-reservation-form
              [selectedDate]="selectedDate"
              [selectedTime]="selectedTime"
            ></app-reservation-form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReservationComponent {
  selectedDate: Date | null = null;
  selectedTime: string | null = null;

  onDateSelected(date: Date) {
    this.selectedDate = date;
    this.selectedTime = null;
  }

  onTimeSelected(time: string) {
    this.selectedTime = time;
  }
}