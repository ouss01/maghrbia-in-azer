import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartenaireService } from './partenaire.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Import nécessaire pour [(ngModel)]

@Component({
  selector: 'app-all-users',
  standalone: true,
  imports: [CommonModule, FormsModule], // Ajout de FormsModule pour ngModel
  template: `
    <div class="container">
      <h2>Liste des Partenaires</h2>

      <!-- Barre de recherche -->
      <input 
        type="text" 
        [(ngModel)]="searchTerm" 
        (input)="filterPartenaires()" 
        placeholder="Rechercher un partenaire..." 
        class="search-bar"
      />

      <!-- Bouton pour ajouter un partenaire, affiché seulement si isButtonVisible est vrai -->
      <button *ngIf="isButtonVisible" (click)="goToAddPartenaire()" class="add-button">+ Ajouter un partenaire</button>

      <ul class="partenaire-list">
        <li *ngFor="let partenaire of filteredPartenaires" class="partenaire-item">
          <h3>{{ partenaire.name }}</h3>
          <p>📞 Contact : {{ partenaire.contactInfo }}</p>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
      text-align: center;
    }
    h2 {
      color: #333;
      margin-bottom: 20px;
    }
    .search-bar {
      width: 90%;
      padding: 8px;
      margin-bottom: 15px;
      border: 1px solid #ccc;
      border-radius: 5px;
      font-size: 14px;
      color: black; /* Texte noir */
    }
    .add-button {
      padding: 10px;
      background: #28a745;
      color: #fff;
      border: none;
      border-radius: 5px;
      font-size: 16px;
      cursor: pointer;
      margin-bottom: 20px;
    }
    .add-button:hover {
      background: #218838;
    }
    .partenaire-list {
      list-style: none;
      padding: 0;
    }
    .partenaire-item {
      background: #f8f9fa;
      margin: 10px 0;
      padding: 15px;
      border-radius: 8px;
      border-left: 5px solid #007bff;
      transition: transform 0.2s;
    }
    .partenaire-item:hover {
      transform: scale(1.02);
      border-left: 5px solid #0056b3;
    }
    h3 {
      margin: 0;
      color: #007bff;
    }
    p {
      margin: 5px 0 0;
      color: #555;
    }
  `]
})
export class AllUsersComponent {
  partenaires: any[] = [];
  filteredPartenaires: any[] = []; // Liste filtrée
  searchTerm: string = ''; // Terme de recherche
  isButtonVisible: boolean = false; // Variable pour gérer l'affichage du bouton

  constructor(private partenaireService: PartenaireService, private router: Router) {}

  ngOnInit() {
    this.fetchPartenaires();
  }

  fetchPartenaires() {
    this.partenaireService.getAllPartenaires().subscribe((data) => {
      console.log('Partenaires fetched:', data);
      this.partenaires = data;
      this.filteredPartenaires = data; // Initialiser la liste filtrée

      // Exemple pour masquer le bouton en fonction d'une condition
      if (this.partenaires.length > 5) {
        this.isButtonVisible = true; // Afficher le bouton si plus de 5 partenaires
      } else {
        this.isButtonVisible = false; // Cacher le bouton sinon
      }
    });
  }

  // Filtrer les partenaires selon la recherche
  filterPartenaires() {
    this.filteredPartenaires = this.partenaires.filter(partenaire =>
      partenaire.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  goToAddPartenaire() {
    this.router.navigate(['/admin/addpartenaire']);
  }
}
  