import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PartenaireService } from './partenaire.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-partenaire-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container bg-gradient-to-r from-blue-900 to-blue-800 p-8 rounded-xl shadow-2xl relative overflow-hidden">
      <!-- Effet de fond bleu dégradé -->
      <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-900/20 opacity-30"></div>
      
      <h2 class="text-4xl font-bold text-white mb-8 relative z-10">Edit a Partner</h2>
      <form (ngSubmit)="updatePartenaire()" #partenaireForm="ngForm" class="space-y-6 relative z-10">
        <!-- Champ Nom -->
        <div class="form-group">
          <label for="name" class="block text-sm font-medium text-gray-300 mb-2">Name</label>
          <div class="relative">
            <input 
              type="text" 
              id="name" 
              class="w-full p-3 rounded-lg border border-blue-700 bg-blue-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-gray-400" 
              [(ngModel)]="partenaire.name" 
              name="name" 
              required
              placeholder="Entrez le nom"
            >
            <span class="absolute right-3 top-3 text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </span>
          </div>
        </div>

        <!-- Champ Contact -->
        <div class="form-group">
          <label for="contactInfo" class="block text-sm font-medium text-gray-300 mb-2">Contact</label>
          <div class="relative">
            <input 
              type="text" 
              id="contactInfo" 
              class="w-full p-3 rounded-lg border border-blue-700 bg-blue-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-gray-400" 
              [(ngModel)]="partenaire.contactInfo" 
              name="contactInfo" 
              required
              placeholder="Entrez le contact"
            >
            <span class="absolute right-3 top-3 text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </span>
          </div>
        </div>

        <!-- Bouton de soumission -->
        <button 
          type="submit" 
          class="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 font-semibold shadow-lg" 
          [disabled]="partenaireForm.invalid"
        >
          Update
        </button>
      </form>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
      border-radius: 16px;
      position: relative;
      overflow: hidden;
    }
    .bg-gradient-to-r {
      background: linear-gradient(to right, #1e3a8a, #1e40af);
    }
    .rounded-xl {
      border-radius: 1rem;
    }
    .shadow-2xl {
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }
    .transition-all {
      transition: all 0.3s ease;
    }
    .focus\:ring-2:focus {
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
    }
    .focus\:outline-none:focus {
      outline: none;
    }
    .hover\:from-blue-600:hover {
      background-image: linear-gradient(to right, #2563eb, #1d4ed8);
    }
    .hover\:to-blue-700:hover {
      background-image: linear-gradient(to right, #1d4ed8, #1e40af);
    }
    .placeholder-gray-400::placeholder {
      color: #9ca3af;
    }
  `]
})
export class UpdatePartenaireEditComponent implements OnInit {
  partenaire: any = {
    name: '',
    contactInfo: ''
  };
  id: number | null = null;

  constructor(
    private partenaireService: PartenaireService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.fetchPartenaire();
    } else {
      alert('ID du partenaire manquant dans l\'URL');
    }
  }

  fetchPartenaire(): void {
    if (this.id !== null) {
      this.partenaireService.getPartenaireById(this.id).subscribe(
        (data) => {
          this.partenaire = data;
        },
        (error) => {
          console.error('Erreur lors de la récupération du partenaire', error);
        }
      );
    }
  }

  updatePartenaire(): void {
    if (this.id !== null) {
      this.partenaireService.updatePartenaire(this.id, this.partenaire).subscribe(
        (response) => {
          alert('Partenaire mis à jour avec succès !');
          this.router.navigate(['/admin/allUsersAdmin']); // Retour à la liste après mise à jour
        },
        (error) => {
          alert('Erreur lors de la mise à jour du partenaire');
          console.error(error);
        }
      );
    }
  }
}