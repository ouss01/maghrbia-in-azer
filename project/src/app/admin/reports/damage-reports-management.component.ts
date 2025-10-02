import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Expert {
  id: number;
  name: string;
  specialization: string[];
  status: 'active' | 'busy' | 'unavailable';
  activeReports: number;
  rating: number;
}

interface DamageReport {
  id: string;
  location: string;
  description: string;
  phoneNumber: string;
  reportUrl: string;
  status: 'pending' | 'in_progress' | 'validated' | 'rejected';
  assignedExpert: string;
  submittedAt: string;
  insuranceType: string;
  lastUpdated: string;
  estimatedCompletion?: string;
  notes?: string[];
  expertDetails?: {
    id: number;
    name: string;
    rating: number;
    specialization: string[];
  };
}

@Component({
  selector: 'app-damage-reports-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6 p-6">
      <!-- Filters -->
      <div class="bg-white p-4 rounded-lg shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row gap-4">
          <div class="flex-1 relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              [(ngModel)]="searchTerm"
              placeholder="Search by ID, Location, or Insurance Type..."
              class="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
            >
          </div>
          <div class="sm:w-48 flex items-center gap-2">
            <svg class="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
            </svg>
            <select
              [(ngModel)]="statusFilter"
              class="w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="validated">Validated</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Reports Table -->
      <div class="bg-white rounded-lg shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="text-left text-sm text-gray-500 border-b border-gray-200">
                <th class="px-6 py-4">Damage ID</th>
                <th class="px-6 py-4">Type</th>
                <th class="px-6 py-4">Location</th>
                <th class="px-6 py-4">Status</th>
                <th class="px-6 py-4">Assigned Expert</th>
                <th class="px-6 py-4">Submitted</th>
                <th class="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let report of filteredReports" class="border-b border-gray-100 last:border-0">
                <td class="px-6 py-4">{{ report.id }}</td>
                <td class="px-6 py-4">
                  <span class="flex items-center gap-2">
                    {{ getInsuranceTypeIcon(report.insuranceType) }}
                    <span class="capitalize">{{ report.insuranceType }}</span>
                  </span>
                </td>
                <td class="px-6 py-4">{{ report.location }}</td>
                <td class="px-6 py-4">
                  <select
                    [(ngModel)]="report.status"
                    (ngModelChange)="handleStatusChange(report.id, $event)"
                    [class]="'px-2 py-1 rounded-full text-sm ' + getStatusBadgeColor(report.status)"
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="validated">Validated</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td class="px-6 py-4">
                  <button
                    (click)="openAssignModal(report)"
                    [class]="'flex items-center gap-2 px-3 py-1 rounded-lg text-sm ' +
                      (report.assignedExpert
                        ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100')"
                  >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    {{ report.assignedExpert || 'Assign Expert' }}
                  </button>
                </td>
                <td class="px-6 py-4">{{ report.submittedAt }}</td>
                <td class="px-6 py-4">
                  <div class="flex gap-2">
                    <button
                      (click)="downloadReport(report)"
                      class="text-[#004A8D] hover:text-[#004A8D]/80 transition"
                      title="Download Report"
                    >
                      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                      </svg>
                    </button>
                    <button
                      (click)="openDetailsModal(report)"
                      class="text-[#004A8D] hover:text-[#004A8D]/80 transition"
                      title="View Details"
                    >
                      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Details Modal -->
      <div *ngIf="showDetailsModal && selectedReport" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg w-full max-w-3xl p-6 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Damage Report Details</h2>
            <button
              (click)="closeDetailsModal()"
              class="text-gray-400 hover:text-gray-600 transition"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="space-y-6">
            <!-- Header Information -->
            <div class="flex justify-between items-start">
              <div>
                <h3 class="text-lg font-semibold text-gray-900">{{ selectedReport.id }}</h3>
                <p class="text-sm text-gray-500">Submitted on {{ selectedReport.submittedAt }}</p>
              </div>
              <span [class]="'px-3 py-1 rounded-full text-sm ' + getStatusBadgeColor(selectedReport.status)">
                {{ selectedReport.status.replace('_', ' ').toUpperCase() }}
              </span>
            </div>

            <!-- Insurance Type -->
            <div class="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
              <svg class="w-5 h-5 text-[#004A8D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <span class="font-medium capitalize">{{ selectedReport.insuranceType }} Insurance</span>
            </div>

            <!-- Main Details -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Location</p>
                    <p class="font-medium">{{ selectedReport.location }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Contact Number</p>
                    <p class="font-medium">{{ selectedReport.phoneNumber }}</p>
                  </div>
                </div>
              </div>
              <div class="space-y-4">
                <div>
                  <p class="text-sm text-gray-500">Last Updated</p>
                  <p class="font-medium">{{ selectedReport.lastUpdated }}</p>
                </div>
                <div *ngIf="selectedReport.estimatedCompletion">
                  <p class="text-sm text-gray-500">Estimated Completion</p>
                  <p class="font-medium">{{ selectedReport.estimatedCompletion }}</p>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div>
              <h4 class="text-sm font-medium text-gray-500 mb-2">Damage Description</h4>
              <div class="bg-gray-50 p-4 rounded-lg">
                <p class="text-gray-900">{{ selectedReport.description }}</p>
              </div>
            </div>

            <!-- Progress Notes -->
            <div *ngIf="selectedReport.notes && selectedReport.notes.length > 0">
              <h4 class="text-sm font-medium text-gray-500 mb-2">Progress Notes</h4>
              <div class="space-y-2">
                <div *ngFor="let note of selectedReport.notes" class="flex items-start gap-2 bg-blue-50 p-3 rounded-lg">
                  <svg class="w-4 h-4 text-blue-500 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <p class="text-blue-900">{{ note }}</p>
                </div>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
              <button
                (click)="downloadReport(selectedReport)"
                class="flex items-center gap-2 text-[#004A8D] hover:text-[#004A8D]/80 transition"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Download Report
              </button>
              <button
                (click)="closeDetailsModal()"
                class="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Assign Expert Modal -->
      <div *ngIf="showAssignModal && selectedReport" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg w-full max-w-md p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-semibold text-gray-900">Assign Expert</h2>
            <button
              (click)="closeAssignModal()"
              class="text-gray-400 hover:text-gray-600 transition"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="space-y-6">
            <div class="bg-gray-50 p-4 rounded-lg">
              <div class="flex items-center gap-2 mb-2">
                <svg class="w-5 h-5 text-[#004A8D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                <span class="font-medium">{{ selectedReport.id }}</span>
              </div>
              <p class="text-sm text-gray-600">{{ selectedReport.description }}</p>
            </div>

            <div>
              <h3 class="text-sm font-medium text-gray-700 mb-4">Available Experts</h3>
              <div class="space-y-3">
                <button
                  *ngFor="let expert of getAvailableExperts(selectedReport.insuranceType)"
                  (click)="assignExpert(selectedReport.id, expert)"
                  class="w-full flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-[#004A8D] hover:bg-[#004A8D]/5 transition"
                >
                  <div class="flex items-center gap-3">
                    <div class="p-2 bg-[#004A8D]/10 rounded-full">
                      <svg class="w-4 h-4 text-[#004A8D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                      </svg>
                    </div>
                    <div class="text-left">
                      <p class="font-medium text-gray-900">{{ expert.name }}</p>
                      <div class="flex items-center gap-2 text-sm text-gray-500">
                        <span class="flex items-center gap-1">
                          ⭐ {{ expert.rating }}
                        </span>
                        <span>•</span>
                        <span>{{ expert.activeReports }} active reports</span>
                      </div>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1">
                    <span
                      *ngFor="let spec of expert.specialization"
                      class="px-2 py-1 bg-[#004A8D]/10 text-[#004A8D] rounded-full text-xs"
                    >
                      {{ spec.toUpperCase() }}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            <div *ngIf="selectedReport.assignedExpert" class="flex justify-between items-center p-4 bg-red-50 rounded-lg">
              <div class="flex items-center gap-2 text-red-600">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M6 18L18 6M6 6l12 12"/>
                </svg>
                <span>Remove current expert?</span>
              </div>
              <button
                (click)="removeExpert(selectedReport.id)"
                class="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
              >
                Remove
              </button>
            </div>

            <div class="flex justify-end">
              <button
                (click)="closeAssignModal()"
                class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DamageReportsManagementComponent {
  experts: Expert[] = [
    {
      id: 1,
      name: 'John Smith',
      specialization: ['home', 'car'],
      status: 'active',
      activeReports: 3,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      specialization: ['health', 'life'],
      status: 'busy',
      activeReports: 2,
      rating: 4.9
    },
    {
      id: 3,
      name: 'Michael Brown',
      specialization: ['car', 'home'],
      status: 'active',
      activeReports: 1,
      rating: 4.7
    }
  ];

  reports: DamageReport[] = [
    {
      id: 'DR-2025-001',
      location: 'New York, NY',
      description: 'Water damage in basement after storm. Multiple rooms affected including storage area and utility room. Water level reached approximately 2 feet.',
      phoneNumber: '+1 (555) 123-4567',
      reportUrl: '#',
      status: 'in_progress',
      assignedExpert: 'John Smith',
      submittedAt: '2025-01-15',
      insuranceType: 'home',
      lastUpdated: '2025-01-16',
      estimatedCompletion: '2025-01-20',
      notes: [
        'Initial assessment completed',
        'Dehumidifiers installed',
        'Waiting for moisture reading results'
      ],
      expertDetails: {
        id: 1,
        name: 'John Smith',
        rating: 4.8,
        specialization: ['home', 'car']
      }
    },
    {
      id: 'DR-2025-002',
      location: 'Los Angeles, CA',
      description: 'Fire damage in kitchen from electrical malfunction. Affected appliances and surrounding cabinets. Smoke damage present.',
      phoneNumber: '+1 (555) 987-6543',
      reportUrl: '#',
      status: 'pending',
      assignedExpert: '',
      submittedAt: '2025-01-16',
      insuranceType: 'home',
      lastUpdated: '2025-01-16'
    },
    {
      id: 'DR-2025-003',
      location: 'Chicago, IL',
      description: 'Vehicle collision damage to front bumper and hood. Airbags deployed. No injuries reported.',
      phoneNumber: '+1 (555) 456-7890',
      reportUrl: '#',
      status: 'validated',
      assignedExpert: 'Sarah Johnson',
      submittedAt: '2025-01-14',
      insuranceType: 'car',
      lastUpdated: '2025-01-15',
      estimatedCompletion: '2025-01-18',
      notes: [
        'Damage assessment completed',
        'Repair estimate approved',
        'Parts ordered'
      ],
      expertDetails: {
        id: 2,
        name: 'Sarah Johnson',
        rating: 4.9,
        specialization: ['health', 'life']
      }
    }
  ];

  searchTerm: string = '';
  statusFilter: string = 'all';
  selectedReport: DamageReport | null = null;
  showDetailsModal: boolean = false;
  showAssignModal: boolean = false;

  get filteredReports(): DamageReport[] {
    return this.reports.filter(report => {
      const matchesSearch = (
        report.id.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        report.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        report.insuranceType.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
      const matchesStatus = this.statusFilter === 'all' || report.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
  }

  handleStatusChange(reportId: string, newStatus: DamageReport['status']) {
    const index = this.reports.findIndex(r => r.id === reportId);
    if (index !== -1) {
      this.reports[index] = {
        ...this.reports[index],
        status: newStatus,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
    }
  }

  assignExpert(reportId: string, expert: Expert) {
    const index = this.reports.findIndex(r => r.id === reportId);
    if (index !== -1) {
      this.reports[index] = {
        ...this.reports[index],
        assignedExpert: expert.name,
        expertDetails: {
          id: expert.id,
          name: expert.name,
          rating: expert.rating,
          specialization: expert.specialization
        },
        lastUpdated: new Date().toISOString().split('T')[0],
        status: 'in_progress'
      };
    }
    this.closeAssignModal();
  }

  removeExpert(reportId: string) {
    const index = this.reports.findIndex(r => r.id === reportId);
    if (index !== -1) {
      this.reports[index] = {
        ...this.reports[index],
        assignedExpert: '',
        expertDetails: undefined,
        lastUpdated: new Date().toISOString().split('T')[0]
      };
    }
    this.closeAssignModal();
  }

  getStatusBadgeColor(status: DamageReport['status']): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'validated':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getInsuranceTypeIcon(type: string): string {
    switch (type) {
      case 'health':
        return '🏥';
      case 'car':
        return '🚗';
      case 'home':
        return '🏠';
      case 'life':
        return '❤️';
      default:
        return '📋';
    }
  }

  getAvailableExperts(insuranceType: string): Expert[] {
    return this.experts.filter(expert => 
      expert.status !== 'unavailable' && 
      expert.specialization.includes(insuranceType)
    );
  }

  downloadReport(report: DamageReport) {
    window.open(report.reportUrl);
  }

  openDetailsModal(report: DamageReport) {
    this.selectedReport = report;
    this.showDetailsModal = true;
  }

  closeDetailsModal() {
    this.selectedReport = null;
    this.showDetailsModal = false;
  }

  openAssignModal(report: DamageReport) {
    this.selectedReport = report;
    this.showAssignModal = true;
  }

  closeAssignModal() {
    this.selectedReport = null;
    this.showAssignModal = false;
  }
}