import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ContratService } from './contrat.service';
import { PartenaireService } from './partenaire.service';

@Component({
  selector: 'app-add-contrat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div class="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- Header Section -->
        <div class="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold flex items-center gap-3">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              Add New Contract
            </h2>
          </div>
        </div>

        <!-- Form Section -->
        <form (ngSubmit)="addContrat()" #contratForm="ngForm" class="p-6 space-y-6">
          <!-- Contract Number -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Contract Number *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="newContrat.numContrat"
                name="numContrat"
                placeholder="CTR-2023-001"
                required
                minlength="5"
                #numContrat="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>
            <div *ngIf="numContrat.invalid && numContrat.touched" class="text-sm text-red-600">
              Contract number must be at least 5 characters
            </div>
          </div>

          <!-- Date Range -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Start Date -->
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">Start Date *</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <input
                  type="date"
                  [(ngModel)]="newContrat.startDate"
                  name="startDate"
                  required
                  #startDate="ngModel"
                  class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
              </div>
              <div *ngIf="startDate.invalid && startDate.touched" class="text-sm text-red-600">
                Start date is required
              </div>
            </div>

            <!-- End Date -->
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">End Date *</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <input
                  type="date"
                  [(ngModel)]="newContrat.endDate"
                  name="endDate"
                  required
                  #endDate="ngModel"
                  class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
              </div>
              <div *ngIf="endDate.invalid && endDate.touched" class="text-sm text-red-600">
                End date is required
              </div>
            </div>
          </div>

          <!-- Partner Selection -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Partner *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <select
                [(ngModel)]="newContrat.partenaireId"
                name="partenaireId"
                required
                #partenaireId="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 bg-white">
                <option value="" disabled selected>Select a partner</option>
                <option *ngFor="let partenaire of partenaires" [value]="partenaire.partenaireId">
                  {{ partenaire.name }}
                </option>
              </select>
            </div>
            <div *ngIf="partenaireId.invalid && partenaireId.touched" class="text-sm text-red-600">
              Partner selection is required
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              [disabled]="contratForm.invalid"
              class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              Add Contract
            </button>
            <button
              type="button"
              (click)="goToList()"
              class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z"/>
              </svg>
              View Contracts
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
    
    /* Smooth transitions */
    .transition-all {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
    
    /* Hover effects */
    .hover-scale {
      transition: transform 0.2s ease-in-out;
    }
    
    .hover-scale:hover {
      transform: scale(1.05);
    }
  `]
})
export class AddContratComponent {
  newContrat = { numContrat: '', startDate: '', endDate: '', partenaireId: null };
  partenaires: any[] = [];

  constructor(
    private contratService: ContratService, 
    private partenaireService: PartenaireService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.fetchPartenaires();
  }

  fetchPartenaires() {
    this.partenaireService.getAllPartenaires().subscribe({
      next: (data) => {
        this.partenaires = data;
      },
      error: (error) => {
        console.error('Error fetching partners:', error);
      }
    });
  }

  addContrat() {
    if (this.newContrat.numContrat && this.newContrat.startDate && this.newContrat.endDate && this.newContrat.partenaireId) {
      const contratToSend = {
        numContrat: this.newContrat.numContrat,
        startDate: this.newContrat.startDate,
        endDate: this.newContrat.endDate,
        partenaire: { partenaireId: this.newContrat.partenaireId }
      };
  
      this.contratService.addContrat(contratToSend).subscribe({
        next: () => {
          alert('Contract added successfully!');
          this.router.navigate(['/admin/allContrats']);
        },
        error: (error) => {
          console.error('Error adding contract:', error);
          alert('Error adding contract. Please try again.');
        }
      });
    }
  }
  
  goToList() {
    this.router.navigate(['/admin/allContrats']);
  }
}