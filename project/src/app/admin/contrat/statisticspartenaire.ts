import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartenaireService } from './partenaire.service';
import { Router, RouterModule } from '@angular/router';
import { Chart, registerables } from 'chart.js';

// Enregistrer les composants de Chart.js
Chart.register(...registerables);

@Component({
  selector: 'app-statistics-partenaire',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="py-16 bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen">
      <div class="max-w-7xl mx-auto px-4 md:px-6">
        <!-- Header -->
        <div class="flex justify-between items-center mb-12">
          <h1 class="text-4xl font-extrabold text-gold-600 flex items-center gap-3">
            <svg class="w-10 h-10 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
            Partner Statistics Dashboard
          </h1>
          <button (click)="goBack()" class="luxury-button">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            Back to Partners
          </button>
        </div>

        <!-- Statistics Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div class="stat-card bg-gradient-to-br from-white to-gray-100 p-6 rounded-xl shadow-lg">
            <h3 class="text-lg font-semibold text-gray-700">Total Partners</h3>
            <p class="text-3xl font-bold text-gold-600 mt-2">{{ totalPartners }}</p>
          </div>
          <div class="stat-card bg-gradient-to-br from-white to-gray-100 p-6 rounded-xl shadow-lg">
            <h3 class="text-lg font-semibold text-gray-700">Accepted Rate</h3>
            <p class="text-3xl font-bold text-green-500 mt-2">{{ acceptedRate }}%</p>
          </div>
          <div class="stat-card bg-gradient-to-br from-white to-gray-100 p-6 rounded-xl shadow-lg">
            <h3 class="text-lg font-semibold text-gray-700">Refused Rate</h3>
            <p class="text-3xl font-bold text-red-500 mt-2">{{ refusedRate }}%</p>
          </div>
          <div class="stat-card bg-gradient-to-br from-white to-gray-100 p-6 rounded-xl shadow-lg">
            <h3 class="text-lg font-semibold text-gray-700">Pending Rate</h3>
            <p class="text-3xl font-bold text-yellow-500 mt-2">{{ pendingRate }}%</p>
          </div>
          <div class="stat-card bg-gradient-to-br from-white to-gray-100 p-6 rounded-xl shadow-lg">
            <h3 class="text-lg font-semibold text-gray-700">Total Contracts</h3>
            <p class="text-3xl font-bold text-gold-600 mt-2">{{ totalContracts }}</p>
          </div>
        </div>

        <!-- Charts -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Pie Chart for Status Distribution -->
          <div class="bg-white p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold text-gray-700 mb-4">Partner Status Distribution</h3>
            <canvas id="statusChart" height="200"></canvas>
          </div>

          <!-- Bar Chart for Contracts per Partner -->
          <div class="bg-white p-6 rounded-xl shadow-lg">
            <h3 class="text-xl font-semibold text-gray-700 mb-4">Contracts per Partner</h3>
            <canvas id="contractsChart" height="200"></canvas>
          </div>
        </div>

        <!-- Liste des partenaires avec leurs contrats -->
        <div class="mt-12 bg-white p-6 rounded-xl shadow-lg">
          <h3 class="text-xl font-semibold text-gray-700 mb-4">Contracts per Partner Details</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead>
                <tr class="bg-gray-100">
                  <th class="p-4 text-gray-700 font-semibold">Partner Name</th>
                  <th class="p-4 text-gray-700 font-semibold">Status</th>
                  <th class="p-4 text-gray-700 font-semibold">Number of Contracts</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let partenaire of partenaires" class="border-b hover:bg-gray-50">
                  <td class="p-4 text-gray-700">{{ partenaire.name }}</td>
                  <td class="p-4 text-gray-700">{{ partenaire.status }}</td>
                  <td class="p-4 text-gray-700">{{ partenaire.contrats?.length || 0 }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .bg-gradient-to-br {
      background: linear-gradient(to bottom right, #1f2937, #111827, #000000);
    }

    .luxury-button {
      padding: 10px 20px;
      border-radius: 25px;
      border: 2px solid #ffffff;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
      font-size: 14px;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      background: #ffffff;
      color: #000000;
    }

    .luxury-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(255, 215, 0, 0.4);
      background: #204c84;
      color: #ffffff;
    }

    .stat-card {
      background: linear-gradient(to bottom right, #ffffff, #f9fafb);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }

    .text-gold-500 {
      color: #d4af37;
    }

    .text-gold-600 {
      color: #b8972d;
    }

    .text-green-500 {
      color: #10b981;
    }

    .text-red-500 {
      color: #ef4444;
    }

    .text-yellow-500 {
      color: #eab308;
    }

    table {
      min-width: 100%;
      border-collapse: collapse;
    }

    th, td {
      border-bottom: 1px solid #e5e7eb;
    }

    tr:hover {
      background-color: #f9fafb;
    }
  `]
})
export class StatisticsPartenaireComponent implements OnInit {
  partenaires: any[] = [];
  totalPartners: number = 0;
  acceptedRate: number = 0;
  refusedRate: number = 0;
  pendingRate: number = 0;
  totalContracts: number = 0;

  private contractsChart: Chart | null = null; // Pour stocker et mettre à jour le graphique

  constructor(private partenaireService: PartenaireService, private router: Router) {}

  ngOnInit() {
    this.fetchPartenaires();
  }

  fetchPartenaires() {
    this.partenaireService.getAllPartenaires().subscribe({
      next: (data) => {
        this.partenaires = data.map(partenaire => ({
          id: partenaire.partenaireId,
          name: partenaire.name || 'Unknown',
          status: partenaire.status || 'Not specified',
          contrats: [] // Initialisation temporaire
        }));

        // Compteur pour suivre quand tous les contrats sont chargés
        let loadedCount = 0;
        const totalToLoad = this.partenaires.length;

        // Récupérer les contrats pour chaque partenaire
        this.partenaires.forEach(partenaire => {
          this.partenaireService.getContractsByPartenaireId(partenaire.id).subscribe({
            next: (contrats) => {
              partenaire.contrats = contrats || [];
              loadedCount++;

              // Une fois tous les contrats chargés, calculer les stats et initialiser les graphiques
              if (loadedCount === totalToLoad) {
                this.calculateStatistics();
                this.initCharts();
              }
            },
            error: (error) => {
              console.error(`Erreur lors de la récupération des contrats pour ${partenaire.name} :`, error);
              loadedCount++;
              if (loadedCount === totalToLoad) {
                this.calculateStatistics();
                this.initCharts();
              }
            }
          });
        });
      },
      error: (error) => {
        console.error('Erreur lors de la récupération des partenaires :', error);
      }
    });
  }

  calculateStatistics() {
    this.totalPartners = this.partenaires.length;

    const accepted = this.partenaires.filter(p => p.status.toLowerCase() === 'accepted').length;
    const refused = this.partenaires.filter(p => p.status.toLowerCase() === 'refused').length;
    const pending = this.partenaires.filter(p => p.status.toLowerCase() === 'pending').length;

    this.acceptedRate = this.totalPartners > 0 ? Math.round((accepted / this.totalPartners) * 100) : 0;
    this.refusedRate = this.totalPartners > 0 ? Math.round((refused / this.totalPartners) * 100) : 0;
    this.pendingRate = this.totalPartners > 0 ? Math.round((pending / this.totalPartners) * 100) : 0;

    this.totalContracts = this.partenaires.reduce((sum, p) => sum + (p.contrats.length || 0), 0);
  }

  initCharts() {
    // Pie Chart pour la répartition des statuts
    const statusChartCanvas = document.getElementById('statusChart') as HTMLCanvasElement;
    if (statusChartCanvas) {
      new Chart(statusChartCanvas, {
        type: 'pie',
        data: {
          labels: ['Accepted', 'Refused', 'Pending'],
          datasets: [{
            data: [
              this.partenaires.filter(p => p.status.toLowerCase() === 'accepted').length,
              this.partenaires.filter(p => p.status.toLowerCase() === 'refused').length,
              this.partenaires.filter(p => p.status.toLowerCase() === 'pending').length
            ],
            backgroundColor: ['#10b981', '#ef4444', '#eab308'],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: 'top',
              labels: { color: '#333' }
            },
            title: {
              display: true,
              text: 'Partner Status Distribution',
              color: '#333'
            }
          }
        }
      });
    }

    // Bar Chart pour le nombre de contrats par partenaire
    const contractsChartCanvas = document.getElementById('contractsChart') as HTMLCanvasElement;
    if (contractsChartCanvas) {
      // Détruire l'ancien graphique s'il existe
      if (this.contractsChart) {
        this.contractsChart.destroy();
      }

      this.contractsChart = new Chart(contractsChartCanvas, {
        type: 'bar',
        data: {
          labels: this.partenaires.map(p => p.name), // Noms des partenaires
          datasets: [{
            label: 'Number of Contracts',
            data: this.partenaires.map(p => p.contrats.length || 0), // Nombre de contrats par partenaire
            backgroundColor: '#204c84',
            borderColor: '#1e3a8a',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              ticks: { color: '#333' },
              grid: { color: '#e5e7eb' },
              title: {
                display: true,
                text: 'Number of Contracts',
                color: '#333'
              }
            },
            x: {
              ticks: { color: '#333' },
              grid: { display: false },
              title: {
                display: true,
                text: 'Partners',
                color: '#333'
              }
            }
          },
          plugins: {
            legend: {
              display: false
            },
            title: {
              display: true,
              text: 'Contracts per Partner',
              color: '#333'
            }
          }
        }
      });
    }
  }

  goBack() {
    this.router.navigate(['/admin/allUsersAdmin']);
  }
}