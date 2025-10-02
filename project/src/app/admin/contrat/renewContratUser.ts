import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ContratService } from './contrat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-renew-contrat-user',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <h2>Renouvellement de Votre Contrat</h2>
      <div *ngIf="contrat" class="contrat-info">
        <!-- Section Contrat avec icônes SVG et style luxueux -->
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
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <path d="M22 4 12 14.01l-3-3"/>
            </svg>
            <span class="detail-text">Fin actuelle: <strong>{{  contrat.partenaire?.name || 'Non spécifié' }}</strong></span>
          </div>
          <div class="detail-line">
            <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span class="detail-text">Début actuel: <strong>{{ contrat.startDate | date: 'dd/MM/yyyy' }}</strong></span>
          </div>
          <div class="detail-line">
            <svg class="detail-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <path d="M22 4 12 14.01l-3-3"/>
            </svg>
            <span class="detail-text">Fin actuelle: <strong>{{ contrat.endDate | date: 'dd/MM/yyyy' }}</strong></span>
          </div>
           
        </div>

        <!-- Formulaire pour modifier les dates -->
        <form (ngSubmit)="updateDates()" class="form-container">
          <div class="form-group">
            <label for="newStartDate">Nouvelle Date de Début:</label>
            <input type="date" [(ngModel)]="contrat.startDate" name="newStartDate" required>
          </div>
          <div class="form-group">
            <label for="newEndDate">Nouvelle Date de Fin:</label>
            <input type="date" [(ngModel)]="contrat.endDate" name="newEndDate" required>
          </div>
          <button type="submit" class="btn-submit">Mettre à jour les dates</button>
        </form>
      </div>

      <!-- Message de succès ou d'erreur -->
      <div *ngIf="message" class="message">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto:wght@300;400;500&display=swap');

    .container {
      max-width: 600px;
      margin: 40px auto;
      padding: 40px;
      background: linear-gradient(135deg, #f9fafb, #e5e7eb);
      border-radius: 15px;
      box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.1);
      text-align: center;
      font-family: 'Roboto', sans-serif;
      color: #000;
    }

    h2 {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem;
      color: #1e3a8a;
      margin-bottom: 30px;
      text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.1);
    }

    .contrat-info {
      background: #ffffff;
      padding: 25px;
      border-radius: 10px;
      box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.05);
      margin-bottom: 20px;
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
      border-color: #1e3a8a;
      box-shadow: 0 0 10px rgba(30, 58, 138, 0.3);
    }

    .btn-submit {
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

    .btn-submit:hover {
      background: linear-gradient(135deg, #218838, #28a745);
      transform: translateY(-2px);
      box-shadow: 0px 6px 10px rgba(0, 0, 0, 0.3);
    }

    .message {
      margin-top: 20px;
      padding: 15px;
      background-color: #d4edda;
      color: #155724;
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
      .btn-submit {
        width: 100%;
      }
    }
  `]
})
export class RenewContratUserComponent implements OnInit {
  contrat: any;
  message: string | null = null;

  constructor(
    private contratService: ContratService,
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
        this.message = 'Erreur: Impossible de charger le contrat.';
      }
    );
  }

  updateDates(): void {
    if (this.contrat) {
      this.contrat.startDate = new Date(this.contrat.startDate).toISOString();
      this.contrat.endDate = new Date(this.contrat.endDate).toISOString();

      this.contratService.updateContrat(this.contrat.idContrat, this.contrat).subscribe(
        (response) => {
          this.message = 'Dates mises à jour avec succès !';
          setTimeout(() => {
            this.router.navigate(['/']); // Redirection vers la page d'accueil ou autre
          }, 2000);
        },
        (error) => {
          console.error('Erreur lors de la mise à jour des dates', error);
          this.message = 'Erreur lors de la mise à jour des dates.';
        }
      );
    }
  }
}