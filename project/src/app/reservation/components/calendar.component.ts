import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelectable: boolean;
  isSelected: boolean;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow p-6">
      <!-- Calendar Header -->
      <div class="flex items-center justify-between mb-6">
        <button 
          (click)="previousMonth()"
          class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg class="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 19l-7-7 7-7"/>
          </svg>
        </button>

        <h2 class="text-lg font-semibold text-gray-900">
          {{ currentDate | date:'MMMM yyyy' }}
        </h2>

        <button 
          (click)="nextMonth()"
          class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg class="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      <!-- Calendar Grid -->
      <div class="grid grid-cols-7 gap-1">
        <!-- Weekday Headers -->
        <div 
          *ngFor="let day of weekDays" 
          class="h-10 flex items-center justify-center text-sm font-medium text-gray-500"
        >
          {{ day }}
        </div>

        <!-- Calendar Days -->
        <button
          *ngFor="let day of calendarDays"
          (click)="selectDate(day)"
          [disabled]="!day.isSelectable"
          [class]="getDayClasses(day)"
        >
          <span class="text-sm">{{ day.date | date:'d' }}</span>
        </button>
      </div>
    </div>
  `
})
export class CalendarComponent {
  @Input() selectedDate: Date | null = null;
  @Output() dateSelected = new EventEmitter<Date>();

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  calendarDays: CalendarDay[] = [];
  currentDate = new Date();

  ngOnInit() {
    this.generateCalendarDays();
  }

  generateCalendarDays() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    
    const startingDayOfWeek = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    // Previous month days
    const previousMonthDays = [];
    if (startingDayOfWeek > 0) {
      const previousMonth = new Date(year, month, 0);
      const daysFromPreviousMonth = previousMonth.getDate();
      for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const date = new Date(year, month - 1, daysFromPreviousMonth - i);
        previousMonthDays.push({
          date,
          isCurrentMonth: false,
          isToday: this.isToday(date),
          isSelectable: this.isSelectable(date),
          isSelected: this.isSelected(date)
        });
      }
    }

    // Current month days
    const currentMonthDays = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      currentMonthDays.push({
        date,
        isCurrentMonth: true,
        isToday: this.isToday(date),
        isSelectable: this.isSelectable(date),
        isSelected: this.isSelected(date)
      });
    }

    // Next month days
    const totalDays = previousMonthDays.length + currentMonthDays.length;
    const nextMonthDays = [];
    if (totalDays < 42) { // 6 rows × 7 days
      const daysToAdd = 42 - totalDays;
      for (let i = 1; i <= daysToAdd; i++) {
        const date = new Date(year, month + 1, i);
        nextMonthDays.push({
          date,
          isCurrentMonth: false,
          isToday: this.isToday(date),
          isSelectable: this.isSelectable(date),
          isSelected: this.isSelected(date)
        });
      }
    }

    this.calendarDays = [...previousMonthDays, ...currentMonthDays, ...nextMonthDays];
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }

  isSelectable(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  }

  isSelected(date: Date): boolean {
    if (!this.selectedDate) return false;
    return date.getDate() === this.selectedDate.getDate() &&
           date.getMonth() === this.selectedDate.getMonth() &&
           date.getFullYear() === this.selectedDate.getFullYear();
  }

  getDayClasses(day: CalendarDay): string {
    const baseClasses = 'h-10 w-full flex items-center justify-center rounded-lg transition-colors';
    
    if (!day.isSelectable) {
      return `${baseClasses} text-gray-400 cursor-not-allowed`;
    }

    if (day.isSelected) {
      return `${baseClasses} bg-primary text-white hover:bg-primary/90`;
    }

    if (day.isToday) {
      return `${baseClasses} bg-primary/10 text-primary hover:bg-primary/20`;
    }

    if (!day.isCurrentMonth) {
      return `${baseClasses} text-gray-400 hover:bg-gray-100`;
    }

    return `${baseClasses} text-gray-900 hover:bg-gray-100`;
  }

  selectDate(day: CalendarDay) {
    if (day.isSelectable) {
      this.selectedDate = day.date;
      this.dateSelected.emit(day.date);
      this.generateCalendarDays();
    }
  }

  previousMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.generateCalendarDays();
  }

  nextMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.generateCalendarDays();
  }
}