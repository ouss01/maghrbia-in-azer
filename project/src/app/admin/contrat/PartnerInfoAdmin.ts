import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PartenaireService } from './partenaire.service';
import { FormsModule } from '@angular/forms';
import { MailService } from './mail.service';

@Component({
  selector: 'app-partner-info-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="isDetailsPage" class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4 sm:p-6">
      <!-- Insurance-themed Card -->
      <div class="relative w-full max-w-5xl bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-white/20 transform transition-all duration-500 hover:shadow-2xl">
        <!-- Insurance-themed background elements -->
        <div class="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-200/20 blur-xl"></div>
        <div class="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-indigo-200/20 blur-xl"></div>
        
        <!-- Header with Insurance Branding -->
        <div class="p-6 sm:p-8 bg-gradient-to-r from-blue-800 to-indigo-800 text-white relative overflow-hidden">
          <div class="absolute inset-0 opacity-10">
            <div class="absolute top-0 right-0 w-32 h-32 bg-white rounded-full mix-blend-overlay"></div>
            <div class="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full mix-blend-overlay"></div>
          </div>
          
          <div class="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div class="flex items-center space-x-4">
              <div class="p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/10">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Partner Details</h1>
                <p class="text-blue-100/90 text-sm sm:text-base">Maghrebia Assurance Partnership Program</p>
              </div>
            </div>
            <div>
              <span class="px-4 py-2 rounded-full text-xs font-semibold tracking-wide shadow-sm" 
                    [ngClass]="{
                      'bg-amber-100/80 text-amber-800': partenaire?.status === 'pending',
                      'bg-green-100/80 text-green-800': partenaire?.status === 'accepted',
                      'bg-red-100/80 text-red-800': partenaire?.status === 'refused'
                    }">
                {{ partenaire?.status?.toUpperCase() || 'UNKNOWN' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Content Section -->
        <div class="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <!-- Left Column -->
          <div class="space-y-6 sm:space-y-8">
            <!-- Name Card with Insurance Icon -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Partner Name</h3>
                <p class="mt-1 text-lg font-semibold text-gray-800">{{ partenaire?.name || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Contact Card -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Contact Information</h3>
                <p class="mt-1 text-lg font-semibold text-gray-800">{{ partenaire?.contactInfo || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Email Card -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Email Address</h3>
                <p class="mt-1 text-lg font-semibold text-gray-800">{{ partenaire?.gmail || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Insurance Service Type -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Insurance Service Type</h3>
                <p class="mt-1 text-lg font-semibold text-gray-800">{{ partenaire?.typeDeService || 'Not specified' }}</p>
              </div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="space-y-6 sm:space-y-8">
            <!-- Description Card -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Insurance Partnership Description</h3>
                <p class="mt-1 text-gray-700">{{ partenaire?.description || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Suggested Dates Card -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Proposed Meeting Dates</h3>
                <p class="mt-1 text-gray-700">{{ partenaire?.msgDate || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Partnership Reason -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Insurance Partnership Reason</h3>
                <p class="mt-1 text-gray-700">{{ partenaire?.msgSigne || 'Not specified' }}</p>
              </div>
            </div>

            <!-- Partner Logo -->
            <div class="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-blue-100 hover:border-blue-200 transition-colors duration-300">
              <div class="p-3 bg-blue-100 rounded-lg text-blue-800">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-sm font-medium text-gray-500">Partner Logo</h3>
                <div class="mt-2">
                  <img *ngIf="partenaire?.photo" 
                       [src]="partenaire.photo" 
                       alt="Partner logo" 
                       class="w-32 h-32 object-cover rounded-lg border-2 border-gray-100 shadow-sm hover:border-blue-300 transition-all duration-300">
                  <p *ngIf="!partenaire?.photo" class="text-gray-500 italic">No logo available</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Status Update Section -->
        <div class="px-6 sm:px-8 py-6 bg-blue-50/50 border-t border-blue-200/50">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div class="flex-1">
              <h3 class="text-lg font-medium text-gray-900">Update Partnership Status</h3>
              <p class="text-sm text-gray-600">Change the status and notify the partner via email</p>
            </div>
            <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <select [(ngModel)]="partenaire.status" 
                      class="block w-full pl-3 pr-10 py-2 text-base border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-500 sm:text-sm rounded-lg bg-white border shadow-sm">
                <option value="pending">Pending Review</option>
                <option value="accepted">Approved</option>
                <option value="refused">Declined</option>
              </select>
              <button (click)="updateStatus()" 
                      class="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all duration-300">
                <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Update Status
              </button>
            </div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="px-6 sm:px-8 py-4 bg-white border-t border-blue-200/50 flex justify-end">
          <button (click)="goBack()" 
                  class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300">
            <svg class="-ml-1 mr-2 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Partners
          </button>
        </div>
      </div>

      <!-- Email Confirmation Modal -->
      <div *ngIf="showEmailPopup" class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-md transform transition-all duration-300" 
             [ngClass]="{
               'opacity-100 translate-y-0': showEmailPopup,
               'opacity-0 translate-y-4': !showEmailPopup
             }">
          <div class="p-6 bg-gradient-to-r from-blue-800 to-indigo-800 text-white">
            <div class="flex items-center justify-between">
              <h3 class="text-xl font-bold">Send Insurance Partnership Update</h3>
              <button (click)="cancelEmail()" class="text-white/80 hover:text-white transition-colors duration-200">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div class="p-6">
            <p class="text-gray-700 mb-6">
              Send an email notification to <span class="font-semibold">{{ partenaire?.gmail }}</span> about their partnership status with Maghrebia Assurance: 
              <span class="font-bold" [ngClass]="{
                'text-green-600': partenaire?.status === 'accepted',
                'text-red-600': partenaire?.status === 'refused',
                'text-amber-600': partenaire?.status === 'pending'
              }">
                {{ getStatusDisplayText(partenaire?.status) }}
              </span>
            </p>
            <div class="flex justify-end gap-3">
              <button (click)="cancelEmail()" 
                      class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300">
                Cancel
              </button>
              <button (click)="confirmEmail()" 
                      class="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 transition-all duration-300">
                Send Notification
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Notification Toast -->
      <div *ngIf="message" 
           class="fixed bottom-4 right-4 max-w-xs bg-white rounded-xl shadow-lg border-l-4 border-blue-600 overflow-hidden transform transition-all duration-300 z-50"
           [ngClass]="{
             'translate-x-0 opacity-100': message,
             'translate-x-full opacity-0': !message
           }">
        <div class="p-4">
          <div class="flex items-start">
            <div class="flex-shrink-0">
              <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-3 w-0 flex-1 pt-0.5">
              <p class="text-sm font-medium text-gray-900">Maghrebia Assurance</p>
              <p class="mt-1 text-sm text-gray-500">{{ message }}</p>
            </div>
            <div class="ml-4 flex-shrink-0 flex">
              <button (click)="message = ''" class="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .shadow-3xl {
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
    }
    .transition-all {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 300ms;
    }
  `]
})
export class PartnerInfoAdminComponent implements OnInit {
  @Input() partenaireId?: number;
  partenaire: any = null;
  isDetailsPage: boolean = false;
  showEmailPopup: boolean = false;
  message: string = '';

  constructor(
    private partenaireService: PartenaireService,
    private route: ActivatedRoute,
    private router: Router,
    private mailService: MailService
  ) {}

  ngOnInit() {
    const routeId = this.route.snapshot.paramMap.get('id');
    if (routeId) {
      this.isDetailsPage = true;
      const id = +routeId;
      this.fetchPartenaireDetails(id);
    }
  }

  fetchPartenaireDetails(id: number) {
    this.partenaireService.getPartenaireById(id).subscribe(
      (data) => {
        this.partenaire = data;
      },
      (error) => {
        console.error('Error fetching partenaire info', error);
      }
    );
  }

  updateStatus() {
    if (this.partenaire && this.partenaire.partenaireId) {
      this.showEmailPopup = true;
    }
  }

  getStatusDisplayText(status: string): string {
    switch(status) {
      case 'accepted': return 'APPROVED';
      case 'refused': return 'DECLINED';
      case 'pending': return 'UNDER REVIEW';
      default: return status?.toUpperCase() || 'UNKNOWN';
    }
  }

  private getEmailTemplate(status: string, name: string): string {
    const isAccepted = status === 'accepted';
    return `
      <html>
      <head>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.5;
            color: #1a202c;
          }
          .header-gradient {
            background: linear-gradient(135deg, #1e3a8a, #3730a3);
          }
          .status-box {
            background: ${isAccepted ? '#f0fdf4' : '#fef2f2'};
            border: 1px solid ${isAccepted ? '#86efac' : '#fca5a5'};
            color: ${isAccepted ? '#166534' : '#991b1b'};
          }
          .insurance-icon {
            color: #2563eb;
          }
          .footer {
            background-color: #f8fafc;
            border-top: 1px solid #e2e8f0;
          }
        </style>
      </head>
      <body style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 0; border: 1px solid #e2e8f0; border-radius: 0.5rem; overflow: hidden;">
        <!-- Header with Insurance Branding -->
        <div style="padding: 2rem; text-align: center;" class="header-gradient">
          <div style="display: inline-block; background-color: rgba(255,255,255,0.1); padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
            <svg style="width: 2.5rem; height: 2.5rem;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 style="color: white; margin: 0; font-size: 1.5rem; font-weight: 600;">Maghrebia Assurance Partnership</h2>
          <p style="color: rgba(255,255,255,0.9); margin-top: 0.5rem; font-size: 0.875rem;">Building secure futures together</p>
        </div>
        
        <!-- Email Content -->
        <div style="padding: 2rem;">
          <p style="font-size: 1rem; margin-bottom: 1.5rem;">Dear ${name},</p>
          
          <p style="font-size: 1rem; margin-bottom: 1.5rem;">
            Thank you for your interest in partnering with Maghrebia Assurance. We have reviewed your application and are pleased to inform you of our decision.
          </p>
          
          <!-- Status Box -->
          <div style="text-align: center; margin: 2rem 0; padding: 1.5rem; border-radius: 0.5rem;" class="status-box">
            <p style="font-size: 1.125rem; font-weight: 600; margin: 0;">
              Partnership Status: ${this.getStatusDisplayText(status)}
            </p>
          </div>
          
          <p style="font-size: 1rem; margin-bottom: 2rem;">
            ${isAccepted 
              ? 'Congratulations! Your organization has been approved as a Maghrebia Assurance partner. Our Partnership Team will contact you within 3 business days to discuss the next steps in our collaboration.' 
              : 'After careful consideration, we regret to inform you that we are unable to proceed with your partnership request at this time. We appreciate your interest in Maghrebia Assurance and encourage you to review our partnership criteria for future opportunities.'}
          </p>
          
          <div style="text-align: center; margin: 2rem 0;">
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Insurance Partnership" style="max-width: 100%; height: auto; border-radius: 0.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          </div>
          
          <p style="font-size: 0.875rem; color: #4b5563; margin-top: 2rem;">
            For any questions regarding this decision, please contact our Partnerships Department at 
            <a href="mailto:partnerships@maghrebia-assurance.com" style="color: #2563eb; text-decoration: none;">partnerships@maghrebia-assurance.com</a>
          </p>
        </div>
        
        <!-- Footer -->
        <div style="padding: 1.5rem; text-align: center;" class="footer">
          <p style="font-size: 0.75rem; color: #64748b; margin: 0;">
            Maghrebia Assurance &copy; ${new Date().getFullYear()} | All Rights Reserved
          </p>
          <p style="font-size: 0.75rem; color: #64748b; margin-top: 0.5rem;">
            <a href="https://www.maghrebia-assurance.com" style="color: #2563eb; text-decoration: none;">www.maghrebia-assurance.com</a>
          </p>
        </div>
      </body>
      </html>
    `;
  }

  confirmEmail() {
    this.showEmailPopup = false;

    this.partenaireService.updatePartenaire(this.partenaire.partenaireId, this.partenaire).subscribe(
      (updatedPartenaire) => {
        this.partenaire = updatedPartenaire;
        
        const subject = 'Maghrebia Assurance Partnership Status Update';
        const emailContent = this.getEmailTemplate(this.partenaire.status, this.partenaire.name);

        this.mailService.sendEmail(this.partenaire.gmail, subject, emailContent).subscribe({
          next: () => {
            this.message = 'Partnership status updated and email sent successfully!';
            setTimeout(() => this.message = '', 5000);
          },
          error: () => {
            this.message = 'Error sending partnership update email.';
            setTimeout(() => this.message = '', 5000);
          }
        });
      },
      (error) => {
        console.error('Error updating status:', error);
        this.message = 'Error updating partnership status.';
        setTimeout(() => this.message = '', 5000);
      }
    );
  }

  cancelEmail() {
    this.showEmailPopup = false;
  }

  goBack() {
    this.router.navigate(['/admin/allUsersAdmin']);
  }
}