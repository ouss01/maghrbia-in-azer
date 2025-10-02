import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";

interface DamageReport {
  id: string;
  status: 'pending' | 'in_progress' | 'validated' | 'rejected';
  submittedDate: string;
  location: string;
  description: string;
  phoneNumber: string;
  lastUpdated: string;
  assignedExpert?: string;
  estimatedCompletion?: string;
}

@Component({
  selector: "app-track-report",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm">
        <div class="container mx-auto px-6 py-4">
          <a
            routerLink="/"
            class="text-gray-600 hover:text-gray-900 flex items-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </a>
        </div>
      </nav>

      <div class="container mx-auto px-6 py-8">
        <div class="max-w-3xl mx-auto">
          <div class="bg-white rounded-xl shadow-sm p-8">
            <h1 class="text-2xl font-bold text-gray-900 mb-8">Track Your Damage Report</h1>

            <!-- Demo Information -->
            <div class="mb-8 p-4 bg-blue-50 rounded-lg">
              <div class="flex items-start gap-2">
                <svg class="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <div>
                  <p class="text-blue-800 font-medium">Demo Report IDs Available:</p>
                  <div class="mt-2 space-y-2">
                    <div class="flex items-center gap-2">
                      <code class="px-2 py-1 bg-white rounded text-blue-600">DR-2025-001</code>
                      <span class="text-sm text-blue-600">(In Progress, with assigned expert)</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <code class="px-2 py-1 bg-white rounded text-blue-600">DR-2025-002</code>
                      <span class="text-sm text-blue-600">(Pending review)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form (ngSubmit)="handleSearch($event)" class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-700">Report ID</label>
                <div class="mt-1 relative">
                  <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <input
                    type="text"
                    [(ngModel)]="reportId"
                    name="reportId"
                    placeholder="Enter your report ID (e.g., DR-2025-001)"
                    class="pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50"
                  />
                </div>
              </div>

              <button
                type="submit"
                class="w-full bg-[#004A8D] text-white px-6 py-3 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                Track Report
              </button>
            </form>

            <div *ngIf="error" class="mt-6 p-4 bg-red-50 text-red-600 rounded-lg">
              {{ error }}
            </div>

            <div *ngIf="report" class="mt-8 space-y-6">
              <div class="flex items-center justify-between">
                <h2 class="text-xl font-semibold text-gray-900">Report Details</h2>
                <span [class]="'px-3 py-1 rounded-full text-sm ' + getStatusColor(report.status)">
                  {{ getStatusText(report.status) }}
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p class="text-sm text-gray-500">Report ID</p>
                  <p class="font-medium text-gray-900">{{ report.id }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Submitted Date</p>
                  <p class="font-medium text-gray-900">{{ report.submittedDate }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Last Updated</p>
                  <p class="font-medium text-gray-900">{{ report.lastUpdated }}</p>
                </div>
                <div *ngIf="report.estimatedCompletion">
                  <p class="text-sm text-gray-500">Estimated Completion</p>
                  <p class="font-medium text-gray-900">{{ report.estimatedCompletion }}</p>
                </div>
              </div>

              <div class="bg-gray-50 rounded-lg p-6 space-y-4">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Location</p>
                    <p class="font-medium text-gray-900">{{ report.location }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Description</p>
                    <p class="font-medium text-gray-900">{{ report.description }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Contact Number</p>
                    <p class="font-medium text-gray-900">{{ report.phoneNumber }}</p>
                  </div>
                </div>
                <div *ngIf="report.assignedExpert" class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-[#004A8D] flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div>
                    <p class="text-sm text-gray-500">Assigned Expert</p>
                    <p class="font-medium text-gray-900">{{ report.assignedExpert }}</p>
                  </div>
                </div>
              </div>

              <div class="bg-blue-50 p-4 rounded-lg">
                <p class="text-sm text-blue-800">
                  For any questions about this report, please contact our support team or call 1-800-123-4567.
              </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TrackReportComponent {
  reportId = "";
  report: DamageReport | null = null;
  error = "";

  // Mock data for demonstration
  mockReports: Record<string, DamageReport> = {
    'DR-2025-001': {
      id: 'DR-2025-001',
      status: 'in_progress',
      submittedDate: '2025-01-15',
      location: 'New York, NY',
      description: 'Water damage in basement after storm',
      phoneNumber: '+1 (555) 123-4567',
      lastUpdated: '2025-01-16',
      assignedExpert: 'John Smith',
      estimatedCompletion: '2025-01-20'
    },
    'DR-2025-002': {
      id: 'DR-2025-002',
      status: 'pending',
      submittedDate: '2025-01-16',
      location: 'Los Angeles, CA',
      description: 'Fire damage in kitchen',
      phoneNumber: '+1 (555) 987-6543',
      lastUpdated: '2025-01-16'
    }
  };

  handleSearch(event: Event) {
    event.preventDefault();
    this.error = '';
    this.report = null;

    const foundReport = this.mockReports[this.reportId];
    if (foundReport) {
      this.report = foundReport;
    } else {
      this.error = 'No report found with this ID. Please check the ID and try again.';
    }
  }

  getStatusColor(status: DamageReport['status']): string {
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

  getStatusText(status: DamageReport['status']): string {
    return status.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  }
}