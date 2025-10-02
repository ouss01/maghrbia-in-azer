// src/app/admin/contrat/partenaire-info.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContratService } from './contrat.service';

@Component({
  selector: 'app-partenaire-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="info-container">
      <p class="text-gray-700 flex items-center gap-2">
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
        </svg>
        <strong>Number of Contracts:</strong> {{ contractCount !== null ? contractCount : 'Loading...' }}
      </p>
    </div>
  `,
  styles: [`
    .info-container {
      margin-top: 10px;
      padding: 10px;
      border-radius: 8px;
      background: linear-gradient(145deg, #f5f5f5, #ffffff);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
  `]
})
export class PartenaireInfoComponent {
  @Input() partenaireId!: number;
  contractCount: number | null = null;

  constructor(private contratService: ContratService) {}

  ngOnInit() {
    this.fetchContractCount();
  }

  fetchContractCount() {
    this.contratService.getContractsByPartenaire(this.partenaireId).subscribe(
      (contracts) => {
        this.contractCount = contracts.length;
      },
      (error) => {
        console.error('Error fetching contracts for partenaire:', error);
        this.contractCount = 0;
      }
    );
  }
}