import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ContratService } from './contrat.service'; // Votre service pour récupérer les contrats
import { Chart, registerables } from 'chart.js'; // Importez Chart.js pour le graphique
import { CommonModule } from '@angular/common';

// Enregistrez les composants nécessaires de Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule], // Ajoutez des modules comme CommonModule si nécessaire
  template: `
    <div class="statistics-container">
      <!-- Bouton Retour -->
      <button (click)="goBack()" class="back-button mb-4">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to Contracts
      </button>

      <!-- Cartes de statistiques -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Partners Added</h3>
          <p class="stat-value">{{ partnerCount }}</p>
        </div>
        <div class="stat-card">
          <h3>Contracts Added</h3>
          <p class="stat-value">{{ contractCount }}</p>
        </div>
        <div class="stat-card">
          <h3>Signed Contracts (%)</h3>
          <p class="stat-value">{{ signedPercentage | number:'1.0-2' }}%</p>
        </div>
        <div class="stat-card">
          <h3>Banned Contracts</h3>
          <p class="stat-value">{{ bannedCount }}</p>
        </div>
      </div>

      <!-- Graphique des contrats par mois -->
      <div class="chart-container">
        <h3>Contracts Added by Month</h3>
        <canvas id="contractsChart" height="200"></canvas>
      </div>
    </div>
  `,
  styles: [`
    .statistics-container {
      max-width: 1200px;
      margin: 40px auto;
      padding: 20px;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .back-button {
      display: flex;
      align-items: center;
      padding: 10px 20px;
      background-color: #004A8D;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .back-button:hover {
      background-color: #003366;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .stat-card {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .stat-card h3 {
      font-size: 1.2rem;
      color: #004A8D;
      margin-bottom: 10px;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      color: #333;
    }

    .chart-container {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }

    .chart-container h3 {
      font-size: 1.5rem;
      color: #004A8D;
      margin-bottom: 20px;
      text-align: center;
    }
  `]
})
export class StatisticsComponent implements OnInit {
  partnerCount: number = 0;
  contractCount: number = 0;
  signedPercentage: number = 0;
  bannedCount: number = 0;
  contrats: any[] = [];

  constructor(
    private contratService: ContratService,
    private router: Router
  ) {}

  ngOnInit() {
    this.fetchContrats(); // Récupérer les données au chargement
  }

  // Récupérer les contrats depuis le service
  fetchContrats() {
    this.contratService.getAllContrats().subscribe((data) => {
      this.contrats = data;
      this.calculateStatistics(); // Calculer les statistiques
      this.renderChart(); // Afficher le graphique
    });
  }

  // Calculer les statistiques dynamiques
  calculateStatistics() {
    // Nombre de partenaires (supposant que chaque contrat a un partenaire unique)
    this.partnerCount = new Set(this.contrats.map(c => c.partenaire?.id)).size;

    // Nombre total de contrats
    this.contractCount = this.contrats.length;

    // Pourcentage de contrats signés
    const signedCount = this.contrats.filter(c => c.signature).length;
    this.signedPercentage = this.contractCount > 0 ? (signedCount / this.contractCount) * 100 : 0;

    // Nombre de contrats bannis
    this.bannedCount = this.contrats.filter(c => c.banned).length;
  }

  // Rendre le graphique des contrats par mois
  renderChart() {
    const contractsByMonth = this.getContractsByMonth();
    const labels = Object.keys(contractsByMonth);
    const data = Object.values(contractsByMonth);

    new Chart('contractsChart', {
      type: 'bar',
      data: {
        labels: labels, // Mois (ex. "Jan", "Feb", etc.)
        datasets: [{
          label: 'Contracts Added',
          data: data,
          backgroundColor: '#004A8D',
          borderColor: '#003366',
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Number of Contracts' }
          },
          x: { title: { display: true, text: 'Month' } }
        },
        plugins: {
          legend: { display: true }
        }
      }
    });
  }

  // Calculer les contrats par mois
  getContractsByMonth(): { [key: string]: number } {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const contractsByMonth: { [key: string]: number } = {};

    this.contrats.forEach(contrat => {
      const date = new Date(contrat.startDate);
      const month = months[date.getMonth()];
      contractsByMonth[month] = (contractsByMonth[month] || 0) + 1;
    });

    // Remplir les mois sans contrats avec 0
    months.forEach(month => {
      if (!contractsByMonth[month]) contractsByMonth[month] = 0;
    });

    return contractsByMonth;
  }

  // Retour à la liste des contrats
  goBack() {
    this.router.navigate(['admin/allContrats']);
  }
}