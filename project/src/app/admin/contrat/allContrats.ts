import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContratService } from './contrat.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
  selector: 'app-all-contrats',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header Section -->
      <header class="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-xl">
        <div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between">
            <h1 class="text-3xl font-bold tracking-tight flex items-center">
              <svg class="w-8 h-8 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              Contract Management
            </h1>
            <button 
              (click)="goToAddContrat()"
              class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              New Contract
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
                (input)="filterAndSortContrats()"
                placeholder="Search contracts..."
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>

            <!-- Date Range Filter -->
            <div class="flex flex-col sm:flex-row gap-3">
              <div class="relative flex-1">
                <label class="absolute -top-2 left-2 px-1 text-xs font-medium text-gray-500 bg-white">From</label>
                <input
                  type="date"
                  [(ngModel)]="startDateFilter"
                  (change)="searchByDates()"
                  class="block w-full px-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
              </div>
              <div class="relative flex-1">
                <label class="absolute -top-2 left-2 px-1 text-xs font-medium text-gray-500 bg-white">To</label>
                <input
                  type="date"
                  [(ngModel)]="endDateFilter"
                  (change)="searchByDates()"
                  class="block w-full px-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
              </div>
            </div>

            <!-- Contract Count Filter -->
            <div class="flex items-center gap-3">
              <div class="relative flex-1">
                <label class="absolute -top-2 left-2 px-1 text-xs font-medium text-gray-500 bg-white">Min Contracts</label>
                <div class="flex items-center">
                  <input
                    id="contract-count-filter"
                    type="number"
                    [(ngModel)]="contractCountThreshold"
                    (input)="filterByContractCount()"
                    placeholder="0"
                    class="block w-full px-3 py-3 border border-gray-300 rounded-l-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
                    min="0">
                  <button 
                    (click)="resetContractCountFilter()"
                    class="px-4 py-3 bg-gray-200 text-gray-700 rounded-r-xl hover:bg-gray-300 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Secondary Action Buttons -->
          <div class="mt-6 flex flex-wrap gap-3">
            <button
              (click)="goToCalendar()"
              class="flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 rounded-xl shadow-sm hover:bg-blue-50 transition-colors text-blue-600">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              Calendar View
            </button>
            <button
              (click)="goToStatistics()"
              class="flex items-center gap-2 px-4 py-2 bg-white border border-purple-200 rounded-xl shadow-sm hover:bg-purple-50 transition-colors text-purple-600">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              View Statistics
            </button>
            <div class="ml-auto flex items-center gap-3">
              <label for="sort-select" class="text-sm font-medium text-gray-500">Sort By:</label>
              <select
                id="sort-select"
                [(ngModel)]="sortByField"
                (change)="filterAndSortContrats()"
                class="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
                <option value="">None</option>
                <option value="numContrat">Contract Number</option>
                <option value="partenaire">Partner</option>
                <option value="banned">Banishment Status</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Contracts Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let contrat of filteredContrats" class="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-blue-200">
            <!-- Contract Header -->
            <div class="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-blue-50 to-gray-50">
              <div class="flex items-center gap-3">
                <div class="p-2 bg-blue-100 rounded-lg">
                  <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  {{ contrat.numContrat }}
                  <span *ngIf="contrat.banned" class="ml-2 px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full">BANNED</span>
                </h3>
              </div>
              <div class="flex gap-2">
                <button 
                  (click)="editContratDirect(contrat.id); $event.stopPropagation()"
                  class="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                  aria-label="Edit contract">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                  </svg>
                </button>
                <button 
                  (click)="deleteContrat(contrat.id, $event)"
                  [disabled]="contrat.banned"
                  class="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Delete contract">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Contract Details -->
            <div class="px-6 py-4 space-y-4">
              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Start Date</p>
                  <p class="font-medium text-gray-900">{{ contrat.startDate | date:'mediumDate' }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">End Date</p>
                  <p class="font-medium text-gray-900">{{ contrat.endDate | date:'mediumDate' }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="mt-1 flex-shrink-0 text-gray-500">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Partner</p>
                  <p class="font-medium text-gray-900">{{ contrat.partenaire?.name || 'Unknown' }}</p>
                </div>
              </div>
            </div>

            <!-- Contract Actions -->
            <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-3">
             <button
  (click)="goToContratDetails(contrat); $event.stopPropagation()"
  [disabled]="contrat.banned"
  class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-black text-white rounded-xl shadow-sm hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
  Details
</button>
              <button
                (click)="banOrUnbanContrat(contrat); $event.stopPropagation()"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl shadow-sm transition-colors"
                [ngClass]="{
                  'bg-amber-100 text-amber-800 hover:bg-amber-200': contrat.banned,
                  'bg-blue-100 text-blue-800 hover:bg-blue-200': !contrat.banned
                }">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                {{ contrat.banned ? 'Unban' : 'Ban' }}
              </button>

              <button
                *ngIf="shouldShowRenewButton(contrat)"
                (click)="goToRenewContrat(contrat.id); $event.stopPropagation()"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-xl shadow-sm hover:bg-green-200 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                Renew
              </button>

              <button
                (click)="toggleQRCode(contrat); $event.stopPropagation()"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-xl shadow-sm hover:bg-purple-200 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                QR Code
              </button>

              <button
                (click)="toggleHistory(contrat); $event.stopPropagation()"
                class="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 rounded-xl shadow-sm hover:bg-teal-200 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                History
              </button>
            </div>
          </div>
        </div>

        <!-- QR Code Modal -->
        <div *ngIf="selectedContrat?.showQRCode" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold text-gray-900">Contract QR Code</h3>
              <button 
                (click)="toggleQRCode(selectedContrat)"
                class="text-gray-400 hover:text-gray-500">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="flex flex-col items-center">
              <img [src]="selectedContrat.qrCodeUrl" alt="QR Code" class="w-64 h-64 border-4 border-amber-400 rounded-lg p-2 bg-white">
              <p class="mt-4 text-sm text-gray-500">Scan this QR code to view contract details</p>
              <button
                (click)="toggleQRCode(selectedContrat)"
                class="mt-6 px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all">
                Close
              </button>
            </div>
          </div>
        </div>

        <!-- History Modal -->
        <div *ngIf="selectedContrat?.showHistory" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-2xl w-full max-h-[80vh] flex flex-col">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-xl font-bold text-gray-900">Contract History</h3>
              <button 
                (click)="toggleHistory(selectedContrat)"
                class="text-gray-400 hover:text-gray-500">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            
            <div class="flex gap-3 mb-4">
              <button
                (click)="downloadHistoryPdf(selectedContrat)"
                class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Download PDF
              </button>
              
              <button
                (click)="clearHistory(selectedContrat)"
                class="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
                Clear History
              </button>
            </div>

            <div class="flex-1 overflow-y-auto pr-2">
              <div *ngFor="let event of selectedContrat.history" class="mb-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div class="flex justify-between items-start">
                  <div>
                    <h4 class="font-medium text-gray-900">{{ event.eventType }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ event.eventDescription }}</p>
                  </div>
                  <span class="text-xs text-gray-500 whitespace-nowrap">{{ event.eventDate | date:'medium' }}</span>
                </div>
                <div class="mt-2 text-xs text-gray-500">
                  Modified by: {{ event.modifiedBy || 'System' }}
                </div>
              </div>
              <div *ngIf="!selectedContrat.history || selectedContrat.history.length === 0" class="text-center py-8 text-gray-500">
                No history available for this contract.
              </div>
            </div>

            <button
              (click)="toggleHistory(selectedContrat)"
              class="mt-4 px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all self-center">
              Close
            </button>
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
    /* Custom scrollbar for history modal */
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
    
    /* Gradient text for special elements */
    .gradient-text {
      background-clip: text;
      -webkit-background-clip: text;
      color: transparent;
      background-image: linear-gradient(to right, #3b82f6, #6366f1);
    }
    
    /* Custom shadow for cards */
    .custom-shadow {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }
    
    /* Hover effects for buttons */
    .hover-scale {
      transition: transform 0.2s ease-in-out;
    }
    
    .hover-scale:hover {
      transform: scale(1.05);
    }
  `]
})
export class AllContratsComponent {
  contrats: any[] = [];
  filteredContrats: any[] = [];
  searchTerm: string = '';
  sortByField: string = '';
  startDateFilter: string = '';
  endDateFilter: string = '';
  contractCountThreshold: number | null = null;
  selectedContrat: any = null;

  page: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;

  constructor(
    private contratService: ContratService,

    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.page = parseInt(localStorage.getItem('currentPage') || '1', 10);
    this.fetchContrats();
  }
  fetchContrats() {
    this.contratService.getAllContrats().subscribe({
      next: (data) => {
        this.contrats = data.map(contrat => ({
          id: contrat.idContrat,
          numContrat: contrat.numContrat || 'N/A',
          startDate: contrat.startDate || 'Non précisé',
          endDate: contrat.endDate || 'Non précisé',
          partenaire: contrat.partenaire || { name: 'Inconnu' },
          banned: contrat.banned || false,
          showQRCode: false,
          qrCodeUrl: null,
          showHistory: false,
          history: []
        }));
        this.checkAndBanExpiredContracts();
        this.totalPages = Math.ceil(this.contrats.length / this.itemsPerPage);
        this.filterAndSortContrats();
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des contrats :', error);
        alert('Erreur lors de la récupération des contrats.');
      }
    });
  }

  searchByDates() {
    if (this.startDateFilter && this.endDateFilter) {
      this.contratService.findContratsBetweenDates(this.startDateFilter, this.endDateFilter).subscribe({
        next: (data) => {
          this.contrats = data.map(contrat => ({
            id: contrat.idContrat,
            numContrat: contrat.numContrat || 'N/A',
            startDate: contrat.startDate || 'Non précisé',
            endDate: contrat.endDate || 'Non précisé',
            partenaire: contrat.partenaire || { name: 'Inconnu' },
            banned: contrat.banned || false,
            showQRCode: false,
            qrCodeUrl: null,
            showHistory: false,
            history: []
          }));
          this.checkAndBanExpiredContracts();
          this.totalPages = Math.ceil(this.contrats.length / this.itemsPerPage);
          this.page = 1;
          this.filterAndSortContrats();
        },
        error: (error) => {
          console.error('Erreur lors de la recherche par dates :', error);
          alert('Erreur lors de la recherche des contrats par dates.');
        }
      });
    } else {
      this.fetchContrats();
    }
  }

  filterByContractCount() {
    if (this.contractCountThreshold !== null && this.contractCountThreshold >= 0) {
      this.contratService.getContratsForPartnersWithMoreThanXContracts(this.contractCountThreshold).subscribe({
        next: (data) => {
          this.contrats = data.map(contrat => ({
            id: contrat.idContrat,
            numContrat: contrat.numContrat || 'N/A',
            startDate: contrat.startDate || 'Non précisé',
            endDate: contrat.endDate || 'Non précisé',
            partenaire: contrat.partenaire || { name: 'Inconnu' },
            banned: contrat.banned || false,
            showQRCode: false,
            qrCodeUrl: null,
            showHistory: false,
            history: []
          }));
          this.checkAndBanExpiredContracts();
          this.totalPages = Math.ceil(this.contrats.length / this.itemsPerPage);
          this.page = 1;
          this.filterAndSortContrats();
        },
        error: (error) => {
          console.error('Erreur lors du filtrage par nombre de contrats :', error);
          alert('Erreur lors de la récupération des contrats.');
        }
      });
    } else {
      this.fetchContrats();
    }
  }

  resetContractCountFilter() {
    this.contractCountThreshold = null;
    this.fetchContrats();
  }

  isDateExpired(endDate: string): boolean {
    if (!endDate || endDate === 'Non précisé') return false;
    const today = new Date();
    const contractEndDate = new Date(endDate);
    return today > contractEndDate;
  }

  checkAndBanExpiredContracts() {
    this.contrats.forEach(contrat => {
      if (!contrat.banned && this.isDateExpired(contrat.endDate)) {
        this.contratService.banContrat(contrat.id).subscribe({
          next: () => {
            contrat.banned = true;
            alert(`Contrat ${contrat.numContrat} banni car sa date de fin est dépassée`);
          },
          error: (error) => {
            console.error(`Erreur lors du bannissement du contrat ${contrat.id} :`, error);
            alert('Erreur lors du bannissement du contrat.');
          }
        });
      }
    });
  }

  filterAndSortContrats() {
    const term = this.searchTerm.toLowerCase();
    let filtered = this.contrats.filter(contrat =>
      contrat.numContrat.toLowerCase().includes(term) ||
      (contrat.partenaire?.name?.toLowerCase()?.includes(term) ?? false)
    );

    if (this.sortByField === 'numContrat') {
      filtered.sort((a, b) => a.numContrat.localeCompare(b.numContrat));
    } else if (this.sortByField === 'partenaire') {
      filtered.sort((a, b) => a.partenaire.name.localeCompare(b.partenaire.name));
    } else if (this.sortByField === 'banned') {
      filtered.sort((a, b) => (a.banned === b.banned ? 0 : a.banned ? -1 : 1));
    }

    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
    this.filteredContrats = filtered.slice(
      (this.page - 1) * this.itemsPerPage,
      this.page * this.itemsPerPage
    );
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      localStorage.setItem('currentPage', this.page.toString());
      this.filterAndSortContrats();
    }
  }

  previousPage() {
    if (this.page > 1) {
      this.page--;
      localStorage.setItem('currentPage', this.page.toString());
      this.filterAndSortContrats();
    }
  }

  goToAddContrat() {
    this.router.navigate(['/admin/addContrat']);
  }

  goToCalendar() {
    this.router.navigate(['/admin/calendar']);
  }

  goToStatistics() {
    this.router.navigate(['/admin/statistics']);
  }

  goToContratDetails(contrat: any) {
    this.router.navigate([`/admin/contratDetails/${contrat.id}`]);
  }

  editContratDirect(contratId: number) {
    this.router.navigate([`/admin/updateContratEdit/${contratId}`]);
  }

  deleteContrat(contratId: number, event: Event) {
    event.stopPropagation();
    event.preventDefault();

    if (!contratId) {
      console.error("Erreur : L'ID du contrat est indéfini !");
      alert("Impossible de supprimer ce contrat. ID manquant !");
      return;
    }

    if (confirm("Êtes-vous sûr de vouloir supprimer ce contrat ?")) {
      this.contratService.deleteContrat(contratId).subscribe({
        next: () => {
          this.handleSuccessfulDeletion(contratId);
        },
        error: (error) => {
          if (error.status === 200 && error.error && typeof error.error.text === 'string') {
            this.handleSuccessfulDeletion(contratId);
          } else {
            console.error("Erreur lors de la suppression du contrat :", error);
            if (error.status === 403) {
              alert('Accès interdit : Vérifiez vos permissions ou reconnectez-vous.');
              this.router.navigate(['/login']);
            } else if (error.status === 401) {
              alert('Non authentifié : Votre session a expiré.');
              this.router.navigate(['/login']);
            } else {
              alert("Erreur lors de la suppression du contrat. Veuillez réessayer.");
            }
          }
        }
      });
    }
  }

  private handleSuccessfulDeletion(contratId: number) {
    this.contrats = this.contrats.filter(c => c.id !== contratId);
    this.filterAndSortContrats();
    alert("Contrat supprimé avec succès !");
  }

  banOrUnbanContrat(contrat: any) {
    if (contrat.banned) {
      this.contratService.unbanContrat(contrat.id).subscribe({
        next: () => {
          contrat.banned = false;
          this.filterAndSortContrats();
          alert(`Contrat ${contrat.numContrat} débloqué avec succès`);
        },
        error: (error) => {
          console.error('Erreur lors du déblocage du contrat :', error);
          if (error.status === 403) {
            alert('Accès interdit : Vérifiez vos permissions ou reconnectez-vous.');
            this.router.navigate(['/login']);
          } else if (error.status === 401) {
            alert('Non authentifié : Votre session a expiré.');
            this.router.navigate(['/login']);
          } else {
            alert('Erreur lors du déblocage du contrat.');
          }
        }
      });
    } else {
      this.contratService.banContrat(contrat.id).subscribe({
        next: () => {
          contrat.banned = true;
          this.filterAndSortContrats();
          alert(`Contrat ${contrat.numContrat} banni avec succès`);
        },
        error: (error) => {
          console.error('Erreur lors du bannissement du contrat :', error);
          if (error.status === 403) {
            alert('Accès interdit : Vérifiez vos permissions ou reconnectez-vous.');
            this.router.navigate(['/login']);
          } else if (error.status === 401) {
            alert('Non authentifié : Votre session a expiré.');
            this.router.navigate(['/login']);
          } else {
            alert('Erreur lors du bannissement du contrat.');
          }
        }
      });
    }
  }

  shouldShowRenewButton(contrat: any): boolean {
    if (!contrat.endDate || contrat.banned) return false;
    const today = new Date();
    const endDate = new Date(contrat.endDate);
    const diffDays = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  }

  goToRenewContrat(contratId: number) {
    this.router.navigate([`/admin/renewContrat/${contratId}`]);
  }

  toggleQRCode(contrat: any) {
    if (!contrat.showQRCode) {
      this.selectedContrat = contrat;
      contrat.showHistory = false;
      this.contratService.getContratQRCode(contrat.id).subscribe({
        next: (blob: Blob) => {
          const url = window.URL.createObjectURL(blob);
          contrat.qrCodeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
          contrat.showQRCode = true;
        },
        error: (error) => {
          console.error('Erreur lors de la génération du QR Code :', error);
          if (error.status === 403 || error.status === 401) {
            alert('Session expirée ou accès interdit. Veuillez vous reconnecter.');
            this.router.navigate(['/login']);
          } else {
            alert('Erreur lors de la génération du QR Code.');
          }
        }
      });
    } else {
      contrat.showQRCode = false;
      contrat.qrCodeUrl = null;
      this.selectedContrat = null;
    }
  }

  toggleHistory(contrat: any) {
    if (!contrat.showHistory) {
      this.selectedContrat = contrat;
      contrat.showQRCode = false;
      this.contratService.getContratHistory(contrat.id).subscribe({
        next: (history) => {
          contrat.history = history;
          contrat.showHistory = true;
        },
        error: (error) => {
          console.error('Erreur lors de la récupération de l\'historique :', error);
          if (error.status === 403 || error.status === 401) {
            alert('Session expirée ou accès interdit. Veuillez vous reconnecter.');
            this.router.navigate(['/login']);
          } else {
            alert('Erreur lors de la récupération de l\'historique.');
          }
        }
      });
    } else {
      contrat.showHistory = false;
      contrat.history = [];
      this.selectedContrat = null;
    }
  }

  downloadHistoryPdf(contrat: any) {
    this.contratService.generateContratHistoryPdf(contrat.id).subscribe({
      next: (blob: Blob) => {
        if (blob.size === 0) {
          throw new Error('Received empty PDF blob');
        }
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `contract-history-${contrat.id}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      },
      error: (err) => {
        console.error('Erreur lors du téléchargement du PDF :', err);
        if (err.status === 403) {
          alert('Accès interdit : Vous n\'avez pas la permission de télécharger ce PDF.');
          this.router.navigate(['/login']);
        } else if (err.status === 401) {
          alert('Non authentifié : Votre session a expiré.');
          this.router.navigate(['/login']);
        } else {
          alert('Erreur lors de la génération du PDF. Veuillez réessayer.');
        }
      }
    });
  }

  clearHistory(contrat: any) {
    if (confirm('Êtes-vous sûr de vouloir effacer tout l\'historique de ce contrat ?')) {
      this.contratService.clearContratHistory(contrat.id).subscribe({
        next: () => {
          contrat.history = [];
          alert('Historique effacé avec succès');
        },
        error: (err) => {
          console.error('Erreur lors de l\'effacement de l\'historique :', err);
          if (err.status === 403 || err.status === 401) {
            alert('Session expirée ou accès interdit. Veuillez vous reconnecter.');
            this.router.navigate(['/login']);
          } else {
            alert('Erreur lors de l\'effacement de l\'historique.');
          }
        }
      });
    }
  }
}