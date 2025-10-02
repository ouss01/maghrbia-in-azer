import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ContratService } from './contrat.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-contrat-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="contrat-container" *ngIf="contrat" id="contrat-content">
      <!-- Contract Header -->
      <div class="contrat-header">
        <img src="https://www.maghrebia.com.tn/images/logo.png" alt="Maghrebia Insurance Logo" class="logo" />
        <h1 class="contrat-title">Insurance Contract No. {{ contrat.numContrat }}</h1>
        <p class="contrat-subtitle">Maghrebia Insurance - Excellence in Protection</p>
      </div>

      <!-- Contract Information -->
      <div class="contrat-card">
        <h3 class="section-title">Contract Details</h3>
        <p class="contrat-info">
          <svg class="icon" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/></svg>
          <strong>Start Date:</strong> {{ contrat.startDate }}
        </p>
        <p class="contrat-info">
          <svg class="icon" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/></svg>
          <strong>End Date:</strong> {{ contrat.endDate }}
        </p>
        <p class="contrat-info">
          <svg class="icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
          <strong>Duration:</strong> {{ contratDuration }}
        </p>
        <p class="contrat-info">
          <svg class="icon" viewBox="0 0 24 24"><path d="M15 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 16l-5-2.14L5 19V5h10v14z"/></svg>
          <strong>Partner:</strong> {{ contrat.partenaire?.name || 'Unknown' }}
        </p>
      </div>

      <!-- Terms and Conditions -->
      <div class="contrat-card">
        <h3 class="section-title">Terms & Conditions</h3>
        <p class="contrat-info">
          This contract adheres to the legal framework of the issuing jurisdiction. By entering into this agreement, the subscriber commits to:
        </p>
        <ul class="terms-list">
          <li>Timely payment of insurance premiums as stipulated.</li>
          <li>Notification of the insurer within 48 hours of any claim.</li>
          <li>Accuracy in all declarations, under penalty of contract nullification.</li>
          <li>Termination rights with a 30-day prior notice.</li>
        </ul>
      </div>

      <!-- Legal Clauses -->
      <div class="contrat-card">
        <h3 class="section-title">Legal Provisions</h3>
        <p class="contrat-info">
          Governed by the Insurance Code, all claims must be formally submitted to the insurer's headquarters.
        </p>
        <p class="contrat-info">
          Disputes shall be resolved in the courts of the contract's subscription jurisdiction.
        </p>
      </div>

      <!-- Signature -->
      <div class="signature-section">
        <p class="contrat-info"><strong>Executed in:</strong> Tunis - Ariana Soghra</p>
        <div class="signature-line"></div>
        <p class="signature-label">Subscriber's Signature</p>
      </div>
    </div>

    <!-- Buttons -->
    <div class="buttons-container">
      <button (click)="goBack()" class="back-button">
        <svg class="button-icon" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        Back
      </button>
      <button (click)="downloadPDF()" class="pdf-button">
        <svg class="button-icon" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
        Download PDF
      </button>
    </div>
  `,
  styles: [
    `
      .contrat-container {
        max-width: 900px;
        margin: 40px auto;
        padding: 50px;
        background: linear-gradient(135deg, #f7f9fc 0%, #ffffff 100%);
        border: 2px solid #d4af37;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        font-family: 'Georgia', serif;
        color: #2b2b2b;
      }

      .contrat-header {
        text-align: center;
        margin-bottom: 40px;
        border-bottom: 1px solid #d4af37;
        padding-bottom: 20px;
      }

      .logo {
        width: 180px;
        margin-bottom: 25px;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
      }

      .contrat-title {
        color: #1a2b49;
        font-size: 32px;
        font-weight: bold;
        margin-bottom: 12px;
        letter-spacing: 1px;
      }

      .contrat-subtitle {
        color: #6b7280;
        font-size: 20px;
        font-style: italic;
        letter-spacing: 0.5px;
      }

      .contrat-card {
        background: #fff;
        padding: 25px;
        border-radius: 10px;
        border: 1px solid #e5e7eb;
        margin-bottom: 30px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      }

      .section-title {
        color: #1a2b49;
        font-size: 26px;
        font-weight: bold;
        margin-bottom: 20px;
        border-bottom: 2px solid #d4af37;
        padding-bottom: 8px;
      }

      .contrat-info {
        color: #2b2b2b;
        font-size: 17px;
        line-height: 1.8;
        margin: 12px 0;
        display: flex;
        align-items: center;
      }

      .icon {
        width: 20px;
        height: 20px;
        fill: #d4af37;
        margin-right: 10px;
      }

      .terms-list {
        list-style-type: none;
        margin-left: 30px;
        color: #2b2b2b;
      }

      .terms-list li {
        margin-bottom: 12px;
        position: relative;
      }

      .terms-list li:before {
        content: '■';
        color: #d4af37;
        position: absolute;
        left: -20px;
        font-size: 12px;
        top: 4px;
      }

      .signature-section {
        margin-top: 50px;
        text-align: right;
      }

      .signature-line {
        width: 250px;
        height: 2px;
        background: linear-gradient(to right, #d4af37, #1a2b49);
        margin: 15px 0;
        display: inline-block;
      }

      .signature-label {
        font-size: 16px;
        color: #6b7280;
        font-style: italic;
      }

      .buttons-container {
        display: flex;
        justify-content: space-between;
        margin-top: 50px;
      }

      .back-button, .pdf-button {
        padding: 12px 30px;
        font-size: 16px;
        font-weight: bold;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        transition: all 0.3s ease;
      }

      .button-icon {
        width: 18px;
        height: 18px;
        fill: #fff;
      }

      .back-button {
        background: #1a2b49;
        color: white;
      }

      .back-button:hover {
        background: #d4af37;
        transform: translateY(-2px);
      }

      .pdf-button {
        background: #d4af37;
        color: white;
      }

      .pdf-button:hover {
        background: #1a2b49;
        transform: translateY(-2px);
      }
    `,
  ],
})
export class ContratDetailsComponent {
  contrat: any;
  contratDuration: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contratService: ContratService
  ) {}

  ngOnInit() {
    const contratId = Number(this.route.snapshot.paramMap.get('id'));

    if (isNaN(contratId) || contratId === 0) {
      console.error('ID invalide:', contratId);
      return;
    }

    console.log('ID récupéré de l\'URL:', contratId);
    this.fetchContratDetails(contratId);
  }

  fetchContratDetails(contratId: number) {
    this.contratService.getContratById(contratId).subscribe((data) => {
      if (!data) {
        console.error("Contrat non trouvé pour l'ID:", contratId);
        return;
      }
      this.contrat = data;
      this.calculateContratDuration();
      console.log("Détails du contrat:", this.contrat);
    });
  }

  calculateContratDuration() {
    if (this.contrat.startDate && this.contrat.endDate) {
      const startDate = new Date(this.contrat.startDate);
      const endDate = new Date(this.contrat.endDate);

      const diffInMs = endDate.getTime() - startDate.getTime();
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

      if (diffInDays >= 365) {
        const years = Math.floor(diffInDays / 365);
        this.contratDuration = `${years} year(s)`;
      } else if (diffInDays >= 30) {
        const months = Math.floor(diffInDays / 30);
        this.contratDuration = `${months} month(s)`;
      } else {
        this.contratDuration = `${diffInDays} day(s)`;
      }
    } else {
      this.contratDuration = 'Not specified';
    }
  }

  goBack() {
    this.router.navigate(['/admin/allContrats']);
  }

  async downloadPDF() {
    if (!this.contrat) {
      console.error('Le contrat n\'est pas défini.');
      return;
    }

    await new Promise(resolve => setTimeout(resolve, 100));

    const element = document.getElementById('contrat-content');

    if (!element) {
      console.error('Élément non trouvé : vérifiez que l\'élément avec l\'ID "contrat-content" existe dans le DOM.');
      return;
    }

    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`contrat-${this.contrat.numContrat}.pdf`);
    } catch (error) {
      console.error('Erreur lors de la génération du PDF :', error);
    }
  }
}