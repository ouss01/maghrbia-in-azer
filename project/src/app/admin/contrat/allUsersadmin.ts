import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartenaireService } from './partenaire.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PartnerInfoAdminComponent } from './PartnerInfoAdmin';
import { lastValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-all-users-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, PartnerInfoAdminComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <!-- Header Section -->
      <header class="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-2xl">
        <div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between">
            <h1 class="text-3xl font-bold tracking-tight flex items-center">
              <svg class="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              Partner Management
            </h1>
            <button 
              (click)="goToAddPartenaire()"
              class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              New Partner
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <!-- Filter and Search Section -->
        <div class="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Search Input -->
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="searchTerm"
                (input)="filterAndSortPartenaires()"
                placeholder="Search partners..."
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>

            <!-- Status Filter -->
            <div class="flex items-center gap-3">
              <label for="status-filter" class="text-sm font-medium text-gray-700">Status:</label>
              <select
                id="status-filter"
                [(ngModel)]="statusFilter"
                (change)="filterAndSortPartenaires()"
                class="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="refused">Refused</option>
              </select>
            </div>

            <!-- Sort By -->
            <div class="flex items-center gap-3">
              <label for="sort-select" class="text-sm font-medium text-gray-700">Sort By:</label>
              <select
                id="sort-select"
                [(ngModel)]="sortByField"
                (change)="filterAndSortPartenaires()"
                class="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
                <option value="">Default</option>
                <option value="name">Name (A-Z)</option>
                <option value="contactInfo">Contact Info</option>
                <option value="contractCount">Contract Count</option>
              </select>
            </div>
          </div>

          <!-- Secondary Action Buttons -->
          <div class="mt-6 flex flex-wrap gap-3">
            <button
              (click)="goToStatistics()"
              class="flex items-center gap-2 px-4 py-2 bg-white border border-purple-200 rounded-xl shadow-sm hover:bg-purple-50 transition-colors text-purple-600">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              View Statistics
            </button>
          </div>
        </div>

        <!-- Partners Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let partenaire of filteredPartenaires" 
               class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-blue-200">
            
            <!-- Partner Header -->
            <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-gray-50">
              <div class="flex items-center gap-3">
                <div class="p-2 bg-blue-100 rounded-lg">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  {{ partenaire.name }}
                  <span *ngIf="partenaire.status === 'pending'" class="ml-2 px-2 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">PENDING</span>
                  <span *ngIf="partenaire.status === 'accepted'" class="ml-2 px-2 py-0.5 text-xs font-medium bg-green-100 text-green-800 rounded-full">ACCEPTED</span>
                  <span *ngIf="partenaire.status === 'refused'" class="ml-2 px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full">REFUSED</span>
                </h3>
              </div>
              <div class="flex gap-2">
                <button 
                  (click)="editPartenaireDirect(partenaire.id); $event.stopPropagation()"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                  aria-label="Edit partner">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                  </svg>
                </button>
                <button 
                  (click)="deletePartenaire(partenaire.id, $event)"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                  aria-label="Delete partner">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Partner Details -->
            <div class="px-6 py-4 space-y-4">
              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Contact Info</p>
                  <p class="font-medium text-gray-900">{{ partenaire.contactInfo || 'Not specified' }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Email</p>
                  <p class="font-medium text-gray-900">{{ partenaire.gmail || 'Not specified' }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Contracts</p>
                  <p class="font-medium text-gray-900">{{ partenaire.contrats?.length || 0 }}</p>
                </div>
              </div>
            </div>

            <!-- Partner Actions -->
            <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-3">
            <button
  (click)="toggleContractCount(partenaire.id); $event.stopPropagation()"
  class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-xl shadow-sm hover:bg-blue-200 transition-colors">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
  </svg>
  {{ showContractCount[partenaire.id] ? 'Hide Contracts' : 'Show Contracts' }}
</button>

              <button
                (click)="showMoreInfo(partenaire.id); $event.stopPropagation()"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-xl shadow-sm hover:bg-blue-200 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Details
              </button>
            </div>

            <!-- Contracts List (shown when expanded) -->
            <div *ngIf="showContractCount[partenaire.id]" class="px-6 pb-4">
              <div *ngIf="partenaire.contrats?.length > 0; else noContracts">
                <h4 class="text-sm font-medium text-gray-500 mb-2">Associated Contracts:</h4>
                <ul class="space-y-2">
                  <li *ngFor="let contrat of partenaire.contrats" class="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span class="text-sm font-medium text-gray-700">{{ contrat.numContrat || 'Unnamed Contract' }}</span>
                  </li>
                </ul>
              </div>
              <ng-template #noContracts>
                <div class="text-center py-4 text-gray-500">
                  <svg class="w-8 h-8 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <p class="mt-2">No contracts available</p>
                </div>
              </ng-template>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="mt-8 flex items-center justify-between">
          <div class="text-sm text-gray-500">
            Showing page {{ page }} of {{ totalPages }}
          </div>
          <div class="flex gap-2">
           <button
  (click)="previousPage()"
  [disabled]="page === 1"
  class="px-4 py-2 bg-black text-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
  </svg>
  Previous
</button>
<button
  (click)="nextPage()"
  [disabled]="page === totalPages"
  class="px-4 py-2 bg-black text-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
  Next
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
  </svg>
</button>
          </div>
        </div>
      </main>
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
    
    /* Custom shadows */
    .custom-shadow {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }
    
    /* Gradient backgrounds */
    .gradient-bg {
      background: linear-gradient(135deg, #3b82f6, #6366f1);
    }
  `]
})
export class AllUsersAdminComponent {
  partenaires: any[] = [];
  filteredPartenaires: any[] = [];
  searchTerm: string = '';
  sortByField: string = '';
  statusFilter: string = '';
  showContractCount: { [key: number]: boolean } = {};

  page: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;

  constructor(private partenaireService: PartenaireService, private router: Router) {}

  ngOnInit() {
    this.fetchPartenaires();
  }

  fetchPartenaires() {
    this.partenaireService.getAllPartenaires().subscribe({
      next: (data) => {
        this.partenaires = data.map(partenaire => ({
          id: partenaire.partenaireId,
          name: partenaire.name || 'Unknown',
          contactInfo: partenaire.contactInfo || 'Not specified',
          status: partenaire.status || 'Not specified',
          contrats: [], // Initialization
          gmail: partenaire.gmail || 'Not specified',
          typeDeService: partenaire.typeDeService || 'Not specified',
          description: partenaire.description || 'Not specified',
          photo: partenaire.photo || '',
          msgDate: partenaire.msgDate || 'Not specified',
          msgSigne: partenaire.msgSigne || 'Not specified'
        }));

        // Fetch contracts for each partner
        this.partenaires.forEach(partenaire => {
          this.partenaireService.getContractsByPartenaireId(partenaire.id).subscribe({
            next: (contrats) => {
              partenaire.contrats = contrats || [];
            },
            error: (error) => {
              console.error(`Error fetching contracts for partner ${partenaire.id}:`, error);
            }
          });
        });

        this.totalPages = Math.ceil(this.partenaires.length / this.itemsPerPage);
        this.filterAndSortPartenaires();
      },
      error: (error) => {
        console.error('Error fetching partners:', error);
      }
    });
  }

  filterAndSortPartenaires() {
    const term = this.searchTerm.toLowerCase();
    let filtered = this.partenaires.filter(partenaire =>
      partenaire.name.toLowerCase().includes(term) ||
      (partenaire.contactInfo?.toLowerCase()?.includes(term) ?? false) ||
      (partenaire.gmail?.toLowerCase()?.includes(term) ?? false)
    );

    // Apply status filter
    if (this.statusFilter) {
      filtered = filtered.filter(partenaire => partenaire.status?.toLowerCase() === this.statusFilter.toLowerCase());
    }

    // Apply sorting
    if (this.sortByField === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortByField === 'contactInfo') {
      filtered.sort((a, b) => (a.contactInfo || '').localeCompare(b.contactInfo || ''));
    } else if (this.sortByField === 'contractCount') {
      filtered.sort((a, b) => (b.contrats?.length || 0) - (a.contrats?.length || 0));
    }

    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
    this.filteredPartenaires = filtered.slice(
      (this.page - 1) * this.itemsPerPage,
      this.page * this.itemsPerPage
    );
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.filterAndSortPartenaires();
    }
  }

  previousPage() {
    if (this.page > 1) {
      this.page--;
      this.filterAndSortPartenaires();
    }
  }

  goToAddPartenaire() {
    this.router.navigate(['/admin/addPartenaire']);
  }

  goToStatistics() {
    this.router.navigate(['/admin/statisticspartenaire']);
  }

  toggleContractCount(partenaireId: number) {
    this.showContractCount[partenaireId] = !this.showContractCount[partenaireId];
  }

  showMoreInfo(partenaireId: number) {
    this.router.navigate(['/admin/partenaire-info-admin', partenaireId]);
  }

  editPartenaireDirect(partenaireId: number) {
    this.router.navigate([`/admin/updatePartenaireEdit/${partenaireId}`]);
  }

  deletePartenaire(partenaireId: number, event: Event) {
    event.stopPropagation();
    event.preventDefault();
    
    if (!partenaireId) {
      console.error("Error: Partner ID is undefined!");
      alert("Cannot delete this partner. ID is missing!");
      return;
    }
  
    if (confirm("Are you sure you want to delete this partner?")) {
      this.partenaireService.deletePartenaire(partenaireId).subscribe({
        next: () => {
          this.handleSuccessfulDeletion(partenaireId);
          alert("Partner deleted successfully!");
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 200 && error.error && typeof error.error.text === 'string') {
            this.handleSuccessfulDeletion(partenaireId);
            alert(error.error.text);
          } else if (error.status === 403) {
            alert("Access denied - You don't have permission to delete partners");
          } else {
            console.error("Error deleting partner:", error);
            alert(`Error deleting partner: ${error.message}`);
          }
        }
      });
    }
  }
  
  private handleSuccessfulDeletion(partenaireId: number) {
    this.partenaires = this.partenaires.filter(p => p.id !== partenaireId);
    this.filterAndSortPartenaires();
  }
}