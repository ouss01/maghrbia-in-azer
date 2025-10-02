import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Expert {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialization: string[];
  location: string;
  rating: number;
  activeReports: number;
  completedReports: number;
  status: 'active' | 'busy' | 'unavailable';
  joinDate: string;
  expertise: {
    health: number;
    car: number;
    home: number;
    life: number;
  };
}

@Component({
  selector: 'app-experts-management',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="space-y-6 p-6">
      <!-- Header Actions -->
      <div class="bg-white p-4 rounded-lg shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1 relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              [(ngModel)]="searchTerm"
              (input)="filterExperts()"
              placeholder="Search experts..."
              class="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
            >
          </div>
          <button
            (click)="openAddExpertModal()"
            class="bg-[#004A8D] text-white px-4 py-2 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 4v16m8-8H4"/>
            </svg>
            Add Expert
          </button>
        </div>
      </div>

      <!-- Experts Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let expert of filteredExperts" class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-start justify-between">
            <div class="flex items-start gap-3">
              <div class="p-2 bg-[#004A8D]/10 rounded-full">
                <svg class="w-5 h-5 text-[#004A8D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">{{ expert.name }}</h3>
                <p class="text-sm text-gray-600">{{ expert.email }}</p>
                <p class="text-sm text-gray-600">{{ expert.phone }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button
                (click)="editExpert(expert)"
                class="p-1 text-gray-400 hover:text-[#004A8D] transition"
              >
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
              <button
                (click)="deleteExpert(expert)"
                class="p-1 text-gray-400 hover:text-red-500 transition"
              >
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>

          <div class="mt-4 flex items-center gap-2">
            <svg class="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span class="text-sm text-gray-600">{{ expert.location }}</span>
          </div>

          <div class="mt-4 flex items-center gap-2">
            <svg class="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span class="font-medium">{{ expert.rating }}</span>
            <span class="text-sm text-gray-500">
              ({{ expert.completedReports }} reports)
            </span>
          </div>

          <div class="mt-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Specializations</span>
              <span [class]="'px-2 py-1 rounded-full text-xs ' + getStatusClass(expert.status)">
                {{ expert.status.toUpperCase() }}
              </span>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                *ngFor="let spec of expert.specialization"
                class="px-2 py-1 bg-[#004A8D]/10 text-[#004A8D] rounded-full text-xs"
              >
                {{ spec.toUpperCase() }}
              </span>
            </div>
          </div>

          <button
            (click)="viewProfile(expert)"
            class="mt-4 text-[#004A8D] hover:text-[#004A8D]/80 text-sm font-medium transition"
          >
            View Full Profile
          </button>
        </div>
      </div>

      <!-- Add/Edit Modal -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg w-full max-w-md p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ editingExpert ? 'Edit Expert' : 'Add New Expert' }}
            </h2>
            <button
              (click)="closeModal()"
              class="text-gray-400 hover:text-gray-600 transition"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <form [formGroup]="expertForm" (ngSubmit)="saveExpert()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                formControlName="name"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                formControlName="email"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="tel"
                formControlName="phone"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Location</label>
              <input
                type="text"
                formControlName="location"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
              <div class="space-y-2">
                <label *ngFor="let spec of ['health', 'car', 'home', 'life']" class="flex items-center gap-2">
                  <input
                    type="checkbox"
                    [checked]="isSpecializationSelected(spec)"
                    (change)="toggleSpecialization(spec)"
                    class="rounded text-[#004A8D] focus:ring-[#004A8D]"
                  >
                  <span class="capitalize">{{ spec }} Insurance</span>
                </label>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Status</label>
              <select
                formControlName="status"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
              >
                <option value="active">Active</option>
                <option value="busy">Busy</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>

            <div class="flex justify-end gap-4 mt-6">
              <button
                type="button"
                (click)="closeModal()"
                class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                [disabled]="!expertForm.valid"
                class="bg-[#004A8D] text-white px-4 py-2 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center gap-2 disabled:opacity-50"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
                </svg>
                {{ editingExpert ? 'Save Changes' : 'Add Expert' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ExpertsManagementComponent {
  experts: Expert[] = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@securelife.com',
      phone: '+1 (555) 123-4567',
      specialization: ['home', 'car'],
      location: 'New York, NY',
      rating: 4.8,
      activeReports: 3,
      completedReports: 145,
      status: 'active',
      joinDate: '2024-01-15',
      expertise: {
        health: 0,
        car: 90,
        home: 95,
        life: 0
      }
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@securelife.com',
      phone: '+1 (555) 234-5678',
      specialization: ['health', 'life'],
      location: 'Los Angeles, CA',
      rating: 4.9,
      activeReports: 2,
      completedReports: 167,
      status: 'busy',
      joinDate: '2024-02-01',
      expertise: {
        health: 95,
        car: 0,
        home: 0,
        life: 92
      }
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.b@securelife.com',
      phone: '+1 (555) 345-6789',
      specialization: ['car', 'home'],
      location: 'Chicago, IL',
      rating: 4.7,
      activeReports: 0,
      completedReports: 98,
      status: 'unavailable',
      joinDate: '2024-03-01',
      expertise: {
        health: 0,
        car: 88,
        home: 85,
        life: 0
      }
    }
  ];

  filteredExperts: Expert[] = this.experts;
  searchTerm: string = '';
  showModal: boolean = false;
  editingExpert: Expert | null = null;
  expertForm: FormGroup;
  selectedSpecializations: string[] = [];

  constructor(private fb: FormBuilder) {
    this.expertForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      location: ['', Validators.required],
      status: ['active', Validators.required]
    });
  }

  filterExperts() {
    const term = this.searchTerm.toLowerCase();
    this.filteredExperts = this.experts.filter(expert =>
      expert.name.toLowerCase().includes(term) ||
      expert.email.toLowerCase().includes(term) ||
      expert.location.toLowerCase().includes(term)
    );
  }

  getStatusClass(status: Expert['status']): string {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800';
      case 'unavailable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  openAddExpertModal() {
    this.editingExpert = null;
    this.selectedSpecializations = [];
    this.expertForm.reset({
      status: 'active'
    });
    this.showModal = true;
  }

  editExpert(expert: Expert) {
    this.editingExpert = expert;
    this.selectedSpecializations = [...expert.specialization];
    this.expertForm.patchValue({
      name: expert.name,
      email: expert.email,
      phone: expert.phone,
      location: expert.location,
      status: expert.status
    });
    this.showModal = true;
  }

  isSpecializationSelected(spec: string): boolean {
    return this.selectedSpecializations.includes(spec);
  }

  toggleSpecialization(spec: string) {
    if (this.selectedSpecializations.includes(spec)) {
      this.selectedSpecializations = this.selectedSpecializations.filter(s => s !== spec);
    } else {
      this.selectedSpecializations.push(spec);
    }
  }

  closeModal() {
    this.showModal = false;
    this.editingExpert = null;
    this.selectedSpecializations = [];
    this.expertForm.reset();
  }

  saveExpert() {
    if (this.expertForm.valid) {
      const formValue = this.expertForm.value;
      
      if (this.editingExpert) {
        // Update existing expert
        const index = this.experts.findIndex(e => e.id === this.editingExpert!.id);
        this.experts[index] = {
          ...this.editingExpert,
          ...formValue,
          specialization: this.selectedSpecializations
        };
      } else {
        // Add new expert
        const newExpert: Expert = {
          id: Math.max(...this.experts.map(e => e.id)) + 1,
          ...formValue,
          specialization: this.selectedSpecializations,
          rating: 0,
          activeReports: 0,
          completedReports: 0,
          joinDate: new Date().toISOString().split('T')[0],
          expertise: {
            health: this.selectedSpecializations.includes('health') ? 80 : 0,
            car: this.selectedSpecializations.includes('car') ? 80 : 0,
            home: this.selectedSpecializations.includes('home') ? 80 : 0,
            life: this.selectedSpecializations.includes('life') ? 80 : 0
          }
        };
        this.experts.push(newExpert);
      }

      this.filterExperts();
      this.closeModal();
    }
  }

  deleteExpert(expert: Expert) {
    if (confirm('Are you sure you want to remove this expert?')) {
      this.experts = this.experts.filter(e => e.id !== expert.id);
      this.filterExperts();
    }
  }

  viewProfile(expert: Expert) {
    console.log('View profile:', expert);
  }
}