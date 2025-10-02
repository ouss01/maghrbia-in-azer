import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuoteProgressComponent } from './components/quote-progress.component';
import { PersonalInfoFormComponent } from './components/personal-info-form.component';
import { InsuranceTypeSelectionComponent } from './components/insurance-type-selection.component';
import { CoverageDetailsComponent } from './components/coverage-details.component';
import { QuoteSummaryComponent } from './components/quote-summary.component';
import { QuoteService } from './services/quote.service';
import { Quote, PersonalInfo, CoverageDetails, InsuranceOption } from './models/quote.model';
import { jsPDF } from 'jspdf';

@Component({
  selector: 'app-quote',
  standalone: true,
  imports: [
    CommonModule,
    QuoteProgressComponent,
    PersonalInfoFormComponent,
    InsuranceTypeSelectionComponent,
    CoverageDetailsComponent,
    QuoteSummaryComponent
  ],
  template: `
    <div class="min-h-screen bg-gray-50 pt-32 pb-12">
      <div class="max-w-4xl mx-auto px-4">
        <div class="bg-white rounded-xl shadow-sm p-8">
          <h1 class="text-2xl font-bold text-gray-900 mb-8">Get Your Insurance Quote</h1>
          
          <app-quote-progress
            [currentStep]="currentStep"
            [steps]="steps"
          ></app-quote-progress>

          <div class="mt-8">
            <ng-container [ngSwitch]="currentStep">
              <app-personal-info-form
                *ngSwitchCase="1"
                (formSubmit)="handlePersonalInfoSubmit($event)"
              ></app-personal-info-form>

              <app-insurance-type-selection
                *ngSwitchCase="2"
                (back)="goToPreviousStep()"
                (continue)="handleInsuranceTypeSubmit($event)"
              ></app-insurance-type-selection>

              <app-coverage-details
                *ngSwitchCase="3"
                (back)="goToPreviousStep()"
                (continue)="handleCoverageSubmit($event)"
              ></app-coverage-details>

              <app-quote-summary
                *ngSwitchCase="4"
                (back)="goToPreviousStep()"
                (download)="downloadQuote()"
                (purchase)="purchasePolicy()"
              ></app-quote-summary>
            </ng-container>
          </div>
        </div>
      </div>
    </div>
  `
})
export class QuoteComponent implements OnInit {
  currentStep = 1;
  steps = [
    { title: 'Personal Info', completed: false, current: true },
    { title: 'Insurance Type', completed: false, current: false },
    { title: 'Coverage', completed: false, current: false },
    { title: 'Summary', completed: false, current: false }
  ];

  constructor(
    private quoteService: QuoteService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check for saved quote data
    this.quoteService.currentQuote$.subscribe(quote => {
      if (quote?.personalInfo) {
        this.updateStepStatus(1, true);
      }
      if (quote?.coverageDetails?.insuranceType) {
        this.updateStepStatus(2, true);
      }
      if (quote?.coverageDetails?.coverageAmount) {
        this.updateStepStatus(3, true);
      }
    });
  }

  updateStepStatus(stepNumber: number, completed: boolean) {
    this.steps = this.steps.map((step, index) => ({
      ...step,
      completed: index + 1 < stepNumber || completed,
      current: index + 1 === stepNumber
    }));
  }

  goToNextStep() {
    if (this.currentStep < 4) {
      this.currentStep++;
      this.updateStepStatus(this.currentStep, false);
    }
  }

  goToPreviousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStepStatus(this.currentStep, true);
    }
  }

  handlePersonalInfoSubmit(personalInfo: PersonalInfo) {
    this.quoteService.updatePersonalInfo(personalInfo);
    this.goToNextStep();
  }

  handleInsuranceTypeSubmit(insuranceType: InsuranceOption) {
    const currentQuote = this.quoteService.getCurrentQuote();
    const coverageDetails: CoverageDetails = {
      insuranceType: insuranceType.type,
      coverageAmount: insuranceType.minCoverage,
      deductible: 1000,
      additionalCoverage: []
    };
    
    this.quoteService.updateCoverageDetails(coverageDetails);
    this.goToNextStep();
  }

  handleCoverageSubmit(coverageDetails: Partial<CoverageDetails>) {
    const currentQuote = this.quoteService.getCurrentQuote();
    if (currentQuote?.coverageDetails) {
      this.quoteService.updateCoverageDetails({
        ...currentQuote.coverageDetails,
        ...coverageDetails
      });
    }
    this.goToNextStep();
  }

  downloadQuote() {
    const currentQuote = this.quoteService.getCurrentQuote();
    if (!currentQuote || !currentQuote.personalInfo || !currentQuote.coverageDetails) {
      console.error('Quote data is incomplete');
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let yPos = 20;
    const lineHeight = 10;

    // Header with logo and title
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 74, 141); // Primary color
    doc.text('Insurance Quote', pageWidth / 2, yPos, { align: 'center' });
    yPos += lineHeight * 2;

    // Quote reference
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100);
    const quoteRef = `Quote Reference: QT-${new Date().getTime().toString().slice(-6)}`;
    doc.text(quoteRef, pageWidth / 2, yPos, { align: 'center' });
    yPos += lineHeight * 2;

    // Personal Information
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0);
    doc.text('Personal Information', 20, yPos);
    yPos += lineHeight;

    doc.setFont('helvetica', 'normal');
    const { personalInfo } = currentQuote;
    doc.text(`Name: ${personalInfo.firstName} ${personalInfo.lastName}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Email: ${personalInfo.email}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Phone: ${personalInfo.phone}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Date of Birth: ${new Date(personalInfo.dateOfBirth).toLocaleDateString()}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Address: ${personalInfo.address.street}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`${personalInfo.address.city}, ${personalInfo.address.state} ${personalInfo.address.zipCode}`, 20, yPos);
    yPos += lineHeight * 2;

    // Coverage Details
    doc.setFont('helvetica', 'bold');
    doc.text('Coverage Details', 20, yPos);
    yPos += lineHeight;

    doc.setFont('helvetica', 'normal');
    const { coverageDetails } = currentQuote;
    doc.text(`Insurance Type: ${coverageDetails.insuranceType.toUpperCase()}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Coverage Amount: $${coverageDetails.coverageAmount.toLocaleString()}`, 20, yPos);
    yPos += lineHeight;
    doc.text(`Deductible: $${coverageDetails.deductible.toLocaleString()}`, 20, yPos);
    yPos += lineHeight;

    if (coverageDetails.additionalCoverage.length > 0) {
      yPos += lineHeight;
      doc.setFont('helvetica', 'bold');
      doc.text('Additional Coverage:', 20, yPos);
      yPos += lineHeight;
      doc.setFont('helvetica', 'normal');
      coverageDetails.additionalCoverage.forEach(coverage => {
        doc.text(`• ${coverage}`, 25, yPos);
        yPos += lineHeight;
      });
    }

    // Premium Calculation
    if (currentQuote.calculation) {
      yPos += lineHeight;
      doc.setFont('helvetica', 'bold');
      doc.text('Premium Details', 20, yPos);
      yPos += lineHeight;

      doc.setFont('helvetica', 'normal');
      const { calculation } = currentQuote;
      doc.text(`Monthly Premium: $${calculation.monthlyPremium.toFixed(2)}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Annual Premium: $${calculation.yearlyPremium.toFixed(2)}`, 20, yPos);
      yPos += lineHeight;

      // Premium Breakdown
      yPos += lineHeight;
      doc.text('Premium Breakdown:', 20, yPos);
      yPos += lineHeight;
      doc.text(`Base Premium: $${calculation.coverageBreakdown.basePremium.toFixed(2)}`, 25, yPos);
      yPos += lineHeight;
      doc.text(`Additional Coverage: $${calculation.coverageBreakdown.additionalCoverage.toFixed(2)}`, 25, yPos);
      yPos += lineHeight;
      doc.text(`Discounts: -$${calculation.coverageBreakdown.discounts.toFixed(2)}`, 25, yPos);
    }

    // Footer
    yPos = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('This quote is valid for 30 days from the date of generation.', pageWidth / 2, yPos, { align: 'center' });

    // Save the PDF
    doc.save(`insurance-quote-${new Date().getTime()}.pdf`);
  }

  purchasePolicy() {
    // Implement policy purchase logic
    console.log('Purchasing policy...');
    this.router.navigate(['/purchase-confirmation']);
  }
}