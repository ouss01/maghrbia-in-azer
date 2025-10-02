import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Agency {
  id: number;
  city: string;
  address: string;
  phone: string;
  coordinates: string;
}

@Component({
  selector: 'app-agency-management',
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
              (input)="filterAgencies()"
              placeholder="Search agencies..."
              class="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
            >
          </div>
          <button
            (click)="openAddAgencyModal()"
            class="bg-[#004A8D] text-white px-4 py-2 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 4v16m8-8H4"/>
            </svg>
            Add Agency
          </button>
        </div>
      </div>

      <!-- Agencies Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let agency of filteredAgencies" class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-start justify-between">
            <div class="flex items-start gap-3">
              <div class="p-2 bg-[#004A8D]/10 rounded-full">
                <svg class="w-5 h-5 text-[#004A8D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900">{{ agency.city }}</h3>
                <p class="text-sm text-gray-600">{{ agency.address }}</p>
                <p class="text-sm text-gray-600 mt-1">{{ agency.phone }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button
                (click)="editAgency(agency)"
                class="p-1 text-gray-400 hover:text-[#004A8D] transition"
              >
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
              <button
                (click)="deleteAgency(agency)"
                class="p-1 text-gray-400 hover:text-red-500 transition"
              >
                <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>

          <button
            (click)="toggleMap(agency)"
            class="mt-4 text-sm text-[#004A8D] hover:text-[#004A8D]/80 transition"
          >
            View on Map
          </button>
          
          <div *ngIf="selectedAgency?.id === agency.id" class="mt-4 h-[200px] rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              [src]="getMapUrl(agency.coordinates)"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      <!-- Add/Edit Modal -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg w-full max-w-md p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ editingAgency ? 'Edit Agency' : 'Add New Agency' }}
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

          <form [formGroup]="agencyForm" (ngSubmit)="saveAgency()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">City</label>
              <input
                type="text"
                formControlName="city"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                formControlName="address"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Phone</label>
              <input
                type="text"
                formControlName="phone"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                required
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700">Coordinates (latitude,longitude)</label>
              <input
                type="text"
                formControlName="coordinates"
                class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                placeholder="e.g., 36.799929,10.181531"
                required
              >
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
                [disabled]="!agencyForm.valid"
                class="bg-[#004A8D] text-white px-4 py-2 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center gap-2 disabled:opacity-50"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/>
                </svg>
                {{ editingAgency ? 'Save Changes' : 'Add Agency' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class AgencyManagementComponent {
  agencies: Agency[] = [
    {
      id: 1,
      city: 'Tunis',
      address: '15 Avenue Habib Bourguiba, Tunis 1001',
      phone: '+216 71 123 456',
      coordinates: '36.799929,10.181531'
    },
    {
      id: 2,
      city: 'Sousse',
      address: '25 Avenue 14 Janvier, Sousse 4000',
      phone: '+216 73 234 567',
      coordinates: '35.825603,10.640630'
    },
    {
      id: 3,
      city: 'Sfax',
      address: '10 Route de Tunis, Sfax 3000',
      phone: '+216 74 345 678',
      coordinates: '34.740556,10.760278'
    }
  ];

  filteredAgencies: Agency[] = this.agencies;
  searchTerm: string = '';
  showModal: boolean = false;
  editingAgency: Agency | null = null;
  selectedAgency: Agency | null = null;
  agencyForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private sanitizer: DomSanitizer
  ) {
    this.agencyForm = this.fb.group({
      city: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      coordinates: ['', [
        Validators.required,
        Validators.pattern(/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/)
      ]]
    });
  }

  filterAgencies() {
    const term = this.searchTerm.toLowerCase();
    this.filteredAgencies = this.agencies.filter(agency =>
      agency.city.toLowerCase().includes(term) ||
      agency.address.toLowerCase().includes(term)
    );
  }

  openAddAgencyModal() {
    this.editingAgency = null;
    this.agencyForm.reset();
    this.showModal = true;
  }

  editAgency(agency: Agency) {
    this.editingAgency = agency;
    this.agencyForm.patchValue(agency);
    this.showModal = true;
  }

  deleteAgency(agency: Agency) {
    if (confirm('Are you sure you want to delete this agency?')) {
      this.agencies = this.agencies.filter(a => a.id !== agency.id);
      this.filterAgencies();
    }
  }

  toggleMap(agency: Agency) {
    this.selectedAgency = this.selectedAgency?.id === agency.id ? null : agency;
  }

  getMapUrl(coordinates: string): SafeResourceUrl {
    const url = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${coordinates}&zoom=15`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  closeModal() {
    this.showModal = false;
    this.editingAgency = null;
    this.agencyForm.reset();
  }

  saveAgency() {
    if (this.agencyForm.valid) {
      const formValue = this.agencyForm.value;
      
      if (this.editingAgency) {
        // Update existing agency
        const index = this.agencies.findIndex(a => a.id === this.editingAgency!.id);
        this.agencies[index] = {
          ...this.editingAgency,
          ...formValue
        };
      } else {
        // Add new agency
        const newAgency: Agency = {
          ...formValue,
          id: Math.max(...this.agencies.map(a => a.id)) + 1
        };
        this.agencies.push(newAgency);
      }
      
      this.filterAgencies();
      this.closeModal();
    }
  }
}