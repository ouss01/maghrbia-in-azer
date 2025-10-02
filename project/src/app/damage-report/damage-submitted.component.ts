import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { jsPDF } from "jspdf";

@Component({
  selector: "app-damage-submitted",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 w-full">
        <div class="bg-white rounded-xl shadow-sm p-8 text-center">
          <!-- Success Icon -->
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-8 h-8 text-green-500 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7"/>
            </svg>
          </div>

          <h1 class="text-3xl font-bold text-gray-900 mb-4">
            Report Submitted Successfully
          </h1>

          <p class="text-lg text-gray-600 mb-8">
            Your damage report has been received. We'll review it and get back to you shortly.
          </p>

          <!-- Report Details -->
          <div class="bg-gray-50 rounded-lg p-6 mb-8">
            <div class="text-left space-y-4">
              <div>
                <span class="text-sm text-gray-500">Report ID</span>
                <p class="font-medium text-gray-900">{{ reportId }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-500">Submission Date</span>
                <p class="font-medium text-gray-900">{{ submittedDate }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-500">Status</span>
                <p class="inline-flex items-center gap-2">
                  <span class="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  <span class="font-medium text-gray-900">Pending Review</span>
                </p>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              (click)="downloadReport()"
              class="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v3a2 2 0 002 2h14a2 2 0 002-2v-3M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10"/>
              </svg>
              Download Report
            </button>
            <button 
              (click)="navigate('/report/track')"
              class="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <svg class="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              Track Report Status
            </button>
            <button 
              (click)="navigate('/')"
              class="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-300"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DamageSubmittedComponent implements OnInit {
  reportId: string = '';
  submittedDate: string = '';
  formData: any = null;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      const state = navigation.extras.state as any;
      this.reportId = state.reportId;
      this.submittedDate = state.submittedDate;
      this.formData = state.formData;
    }
  }

  ngOnInit() {
    if (!this.reportId) {
      this.router.navigate(['/']);
    }
  }

  downloadReport() {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;
    const lineHeight = 10;

    // Title
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Damage Report', pageWidth / 2, yPos, { align: 'center' });
    yPos += lineHeight * 2;

    // Report Details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');

    // Report ID and Date
    doc.text(`Report ID: ${this.reportId}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Submission Date: ${this.submittedDate}`, 20, yPos);
    yPos += lineHeight * 1.5;

    // Insurance Type
    doc.setFont('helvetica', 'bold');
    doc.text('Insurance Type:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(this.formData.insuranceType, 80, yPos);
    yPos += lineHeight * 1.5;

    // Location
    doc.setFont('helvetica', 'bold');
    doc.text('Location:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(this.formData.location, 80, yPos);
    yPos += lineHeight * 1.5;

    // Phone Number
    doc.setFont('helvetica', 'bold');
    doc.text('Phone Number:', 20, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(this.formData.phoneNumber, 80, yPos);
    yPos += lineHeight * 1.5;

    // Description
    doc.setFont('helvetica', 'bold');
    doc.text('Description:', 20, yPos);
    yPos += lineHeight;
    doc.setFont('helvetica', 'normal');

    // Split description into multiple lines if needed
    const splitDescription = doc.splitTextToSize(this.formData.description, pageWidth - 40);
    doc.text(splitDescription, 20, yPos);
    yPos += lineHeight * (splitDescription.length + 1.5);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('This is an automatically generated report.', 20, yPos);

    // Save the PDF
    doc.save(`damage-report-${this.reportId}.pdf`);
  }

  navigate(path: string) {
    this.router.navigate([path]);
  }
}