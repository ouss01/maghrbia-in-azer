import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ContratService } from './contrat.service';
import { MailService } from './mail.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-renew-contrat',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <h2>Renouveler le Contrat</h2>
      <form (ngSubmit)="renewContrat()" class="form-container">
        <div *ngIf="contrat" class="contrat-info">
          <div class="contrat-details">
            <div class="detail-line">
              <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
              </svg>
              <span class="detail-text">Contrat: <strong>{{ contrat.numContrat }}</strong></span>
            </div>
            <div class="detail-line">
              <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              <span class="detail-text">Début: <strong>{{ contrat.startDate | date: 'dd/MM/yyyy' }}</strong></span>
            </div>
            <div class="detail-line">
              <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <path d="M22 4 12 14.01l-3-3"/>
              </svg>
              <span class="detail-text">Fin: <strong>{{ contrat.endDate | date: 'dd/MM/yyyy' }}</strong></span>
            </div>
            <div class="detail-line">
              <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <span class="detail-text">Email du partenaire: <strong>{{ contrat.partenaire?.gmail || 'Non spécifié' }}</strong></span>
            </div>
          </div>

          <div class="form-group">
            <label for="startDate">Nouvelle Date de Début:</label>
            <input type="date" [(ngModel)]="contrat.startDate" name="startDate" required>
          </div>
          <div class="form-group">
            <label for="endDate">Nouvelle Date de Fin:</label>
            <input type="date" [(ngModel)]="contrat.endDate" name="endDate" required>
          </div>

          <div class="button-group">
            <button type="submit" class="btn-luxury">Renouveler</button>
            <button type="button" (click)="sendRenewalEmail()" class="btn-email">Envoyer un email au partenaire</button>
          </div>
        </div>
      </form>

      <div *ngIf="successMessage" class="success-message">
        {{ successMessage }}
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto:wght@300;400;500&display=swap');
    .container {
      max-width: 600px;
      margin: 40px auto;
      padding: 40px;
      background: linear-gradient(135deg, #1e3a8a, #3b82f6);
      border-radius: 15px;
      box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.3);
      text-align: center;
      font-family: 'Roboto', sans-serif;
      color: #000;
    }
    h2 {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem;
      color: #fff;
      margin-bottom: 30px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }
    .contrat-info {
      background: rgba(255, 255, 255, 0.9);
      padding: 25px;
      border-radius: 10px;
      box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.1);
      margin-bottom: 30px;
    }
    .contrat-details {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 20px;
    }
    .detail-line {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .detail-icon {
      width: 24px;
      height: 24px;
      color: #1e3a8a;
    }
    .detail-text {
      font-size: 1.1rem;
      color: #333;
    }
    .detail-text strong {
      color: #1e3a8a;
    }
    .form-group {
      margin-bottom: 20px;
      text-align: left;
    }
    label {
      display: block;
      font-size: 1.1rem;
      color: #333;
      margin-bottom: 8px;
    }
    input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 1rem;
      background: #fff;
      color: #000;
      transition: all 0.3s ease;
    }
    input:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
    }
    .button-group {
      display: flex;
      gap: 15px;
      justify-content: center;
    }
    .btn-luxury {
      padding: 14px 28px;
      background: linear-gradient(135deg, #ffa500, #ff8c00);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-size: 1.2rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
    }
    .btn-luxury:hover {
      background: linear-gradient(135deg, #ff8c00, #ffa500);
      transform: translateY(-2px);
      box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.3);
    }
    .btn-email {
      padding: 14px 28px;
      background: linear-gradient(135deg, #28a745, #218838);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-size: 1.2rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
    }
    .btn-email:hover {
      background: linear-gradient(135deg, #218838, #28a745);
      transform: translateY(-2px);
      box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.3);
    }
    .success-message {
      margin-top: 20px;
      padding: 15px;
      background-color: #28a745;
      color: #fff;
      border-radius: 8px;
      font-size: 1.2rem;
      box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
    }
    @media (max-width: 768px) {
      .container {
        padding: 20px;
        margin: 20px;
      }
      h2 {
        font-size: 2rem;
      }
      .contrat-info {
        padding: 20px;
      }
      .button-group {
        flex-direction: column;
      }
      .btn-luxury, .btn-email {
        width: 100%;
      }
    }
  `]
})
export class RenewContratComponent implements OnInit {
  contrat: any;
  successMessage: string | null = null;

  constructor(
    private contratService: ContratService,
    private mailService: MailService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const contratId = +this.route.snapshot.paramMap.get('id')!;
    this.contratService.getContratById(contratId).subscribe(
      (data) => {
        this.contrat = data;
        this.contrat.startDate = new Date(this.contrat.startDate).toISOString().split('T')[0];
        this.contrat.endDate = new Date(this.contrat.endDate).toISOString().split('T')[0];
      },
      (error) => {
        console.error('Erreur lors de la récupération du contrat', error);
        this.successMessage = 'Erreur: Impossible de charger le contrat.';
      }
    );
  }

  renewContrat(): void {
    if (this.contrat) {
      this.contrat.startDate = new Date(this.contrat.startDate).toISOString();
      this.contrat.endDate = new Date(this.contrat.endDate).toISOString();

      this.contratService.updateContrat(this.contrat.idContrat, this.contrat).subscribe(
        (response) => {
          this.successMessage = 'Renouvellement réussi!';
          setTimeout(() => {
            this.router.navigate(['/admin/allContrats']);
          }, 2000);
        },
        (error) => {
          console.error('Erreur lors du renouvellement du contrat', error);
          this.successMessage = 'Erreur lors du renouvellement.';
        }
      );
    }
  }

  sendRenewalEmail(): void {
    if (!this.contrat || !this.contrat.partenaire?.gmail) {
      this.successMessage = 'Erreur: Email du partenaire non disponible.';
      return;
    }

    const renewUrl = `${window.location.origin}/renewContratUser/${this.contrat.idContrat}`;
    const emailBody = `
      <html>
      <body style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9f9f9; padding: 20px;">
        <div style="background: linear-gradient(135deg, #003087, #0078d4); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
          <h2 style="color: white; margin: 0; font-size: 24px;">Renouvellement de Votre Contrat</h2>
        </div>
        <div style="background: white; padding: 20px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
          <p style="font-size: 16px; color: #333; line-height: 1.5;">
            Cher(e) partenaire,<br><br>
            Votre contrat n°${this.contrat.numContrat} arrive bientôt à expiration (le ${new Date(this.contrat.endDate).toLocaleDateString('fr-FR')}).
            Pour renouveler votre contrat, veuillez cliquer sur le lien ci-dessous pour choisir les nouvelles dates de début et de fin :
          </p>
          <div style="text-align: center; margin: 20px 0;">
            <a href="${renewUrl}" style="display: inline-block; padding: 10px 20px; background-color: #28a745; color: white; text-decoration: none; border-radius: 5px;">Choisir les dates de renouvellement</a>
          </div>
          <p style="font-size: 14px; color: #666; text-align: center; margin-top: 20px;">Maghrebia Assurance - Votre avenir, notre priorité</p>
        </div>
      </body>
      </html>
    `;

    this.mailService.sendEmail(
      this.contrat.partenaire.gmail,
      'Renouvellement de Votre Contrat - Maghrebia Assurance',
      emailBody
    ).subscribe({
      next: (response: string) => {
        console.log('Réponse du serveur:', response);
        this.successMessage = `Email envoyé avec succès à ${this.contrat.partenaire.gmail}`;
      },
      error: (err) => {
        console.error('Erreur lors de l\'envoi de l\'email:', err);
        this.successMessage = 'Erreur lors de l\'envoi de l\'email.';
      }
    });
  }
}