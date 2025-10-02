import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContratService } from './contrat.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-contrat-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2 class="text-luxury">Edit a Contract</h2>
      <form (ngSubmit)="updateContrat()" #contratForm="ngForm">
        <div class="form-group">
          <label for="numContrat" class="text-luxury">Contract Numbert</label>
          <input type="text" id="numContrat" class="form-control luxury-input" [(ngModel)]="contrat.numContrat" name="numContrat" required>
        </div>
        <div class="form-group">
          <label for="startDate" class="text-luxury">Start Date</label>
          <input type="date" id="startDate" class="form-control luxury-input" [(ngModel)]="contrat.startDate" name="startDate" required>
        </div>
        <div class="form-group">
          <label for="endDate" class="text-luxury">End Date</label>
          <input type="date" id="endDate" class="form-control luxury-input" [(ngModel)]="contrat.endDate" name="endDate" required>
        </div>
        <button type="submit" class="btn-luxury" [disabled]="contratForm.invalid">Update</button>
      </form>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Roboto:wght@300;400;500&display=swap');

    .container {
      max-width: 600px;
      margin: 20px auto;
      padding: 40px;
      background: #1e3a8a; /* Fond bleu */
      border-radius: 12px;
      box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.2);
      text-align: center;
      color: white; /* Texte blanc */
      font-family: 'Roboto', sans-serif;
    }

    .text-luxury {
      color: #ffffff; /* Texte blanc */
      font-family: 'Playfair Display', serif;
      font-size: 1.2em;
    }

    .form-group {
      margin-bottom: 20px;
      text-align: left;
    }

    .luxury-input {
      width: 100%;
      padding: 10px;
      border: 1px solid #444;
      border-radius: 6px;
      background-color: rgba(255, 255, 255, 0.1); /* Fond semi-transparent */
      color: white; /* Texte blanc */
      font-size: 1em;
      transition: border-color 0.3s ease;
    }

    .luxury-input:focus {
      border-color: #ffa500; /* Bordure orange au focus */
      outline: none;
    }

    .btn-luxury {
      background: #808080; /* Fond gris par défaut */
      border: none;
      padding: 12px 24px;
      border-radius: 30px; /* Bouton arrondi */
      color: white; /* Texte blanc */
      font-size: 1em;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.3s ease, transform 0.2s ease;
    }

    .btn-luxury:hover {
      background: #ffa500; /* Fond orange au survol */
      transform: translateY(-2px); /* Léger déplacement vers le haut */
    }

    .btn-luxury:disabled {
      background: #444; /* Fond gris pour bouton désactivé */
      color: #777; /* Texte gris pour bouton désactivé */
      cursor: not-allowed;
    }
  `]
})
export class UpdateContratEditComponent implements OnInit {
  contrat: any = {
    numContrat: '',
    startDate: '',
    endDate: ''
  };
  id: number | null = null;

  constructor(
    private contratService: ContratService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.fetchContrat();
    } else {
      alert('ID du contrat manquant dans l\'URL');
    }
  }

  fetchContrat(): void {
    if (this.id !== null) {
      this.contratService.getContratById(this.id).subscribe(
        (data) => {
          this.contrat = data;
        },
        (error) => {
          console.error('Erreur lors de la récupération du contrat', error);
        }
      );
    }
  }

  updateContrat(): void {
    if (this.id !== null) {
      this.contratService.updateContrat(this.id, this.contrat).subscribe(
        (response) => {
          alert('Contrat mis à jour avec succès !');
          this.router.navigate(['/admin/allContrats']); 
        },
        (error) => {
          alert('Erreur lors de la mise à jour du contrat');
          console.error(error);
        }
      );
    }
  }
}