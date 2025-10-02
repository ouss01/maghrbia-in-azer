import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ContratService } from './contrat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-renew-contrat-auto',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <h2>Renouvellement Automatique du Contrat</h2>
      <div *ngIf="contrat" class="contrat-info">
        <p>Contrat: <strong>{{ contrat.numContrat }}</strong></p>
        <p>Date de début actuelle: <strong>{{ contrat.startDate | date: 'dd/MM/yyyy' }}</strong></p>
        <p>Date de fin actuelle: <strong>{{ contrat.endDate | date: 'dd/MM/yyyy' }}</strong></p>

        <form (ngSubmit)="renewContrat()" class="form-container">
          <div class="form-group">
            <label for="startDate">Nouvelle Date de Début :</label>
            <input type="date" id="startDate" [(ngModel)]="contrat.startDate" name="startDate" required>
          </div>
          <div class="form-group">
            <label for="endDate">Nouvelle Date de Fin :</label>
            <input type="date" id="endDate" [(ngModel)]="contrat.endDate" name="endDate" required>
          </div>
          <button type="submit" class="btn-submit">Confirmer le Renouvellement</button>
        </form>
      </div>
      <div *ngIf="!contrat" class="error-message">Contrat non trouvé ou erreur de chargement.</div>
      <div *ngIf="successMessage" class="success-message">{{ successMessage }}</div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 40px auto;
      padding: 20px;
      background: #f9f9f9;
      border-radius: 10px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      text-align: center;
    }
    h2 {
      color: #003087;
      margin-bottom: 20px;
    }
    .contrat-info {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .form-group {
      margin-bottom: 15px;
      text-align: left;
    }
    label {
      display: block;
      margin-bottom: 5px;
      color: #333;
    }
    input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
    .btn-submit {
      padding: 10px 20px;
      background-color: #28a745;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
    .btn-submit:hover {
      background-color: #218838;
    }
    .success-message {
      color: #28a745;
      margin-top: 20px;
    }
    .error-message {
      color: #dc3545;
      margin-top: 20px;
    }
  `]
})
export class RenewContratAutoComponent implements OnInit {
  contrat: any;
  successMessage: string | null = null;

  constructor(
    private contratService: ContratService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const contratId = this.route.snapshot.paramMap.get('id');
    if (contratId) {
      this.contratService.getContratById(+contratId).subscribe(
        (data) => {
          this.contrat = data;
          this.contrat.startDate = new Date(this.contrat.startDate).toISOString().split('T')[0];
          this.contrat.endDate = new Date(this.contrat.endDate).toISOString().split('T')[0];
        },
        (error) => {
          console.error('Erreur lors de la récupération du contrat', error);
          this.contrat = null;
        }
      );
    }
  }

  renewContrat(): void {
    if (this.contrat) {
      this.contratService.updateContrat(this.contrat.idContrat, this.contrat).subscribe(
        (response) => {
          this.successMessage = 'Contrat renouvelé avec succès !';
          setTimeout(() => {
            this.router.navigate(['/']); // Redirection vers la page d'accueil ou autre
          }, 2000);
        },
        (error) => {
          console.error('Erreur lors du renouvellement', error);
          this.successMessage = 'Erreur lors du renouvellement.';
        }
      );
    }
  }
}