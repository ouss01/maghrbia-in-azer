import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContratService } from './contrat.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-all-contrats-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="luxury-background">
      <div class="luxury-overlay"></div>
      <div class="luxury-container">
        <!-- Header Section -->
        <div class="luxury-card">
          <div class="luxury-header">
            <div class="luxury-header-decoration">
              <svg viewBox="0 0 100 10" class="luxury-divider">
                <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(245, 200, 100, 0.3)" stroke-width="2"/>
              </svg>
            </div>
            <h1 class="luxury-title">
              <svg class="luxury-icon-main" viewBox="0 0 24 24">
                <path fill="currentColor" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              All Contracts
            </h1>
          </div>

          <!-- Filter and Search Section -->
          <div class="luxury-form-section">
            <div class="luxury-input-group">
              <div class="luxury-input-decoration">
                <svg class="luxury-input-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="searchTerm"
                (input)="filterAndSortContrats()"
                placeholder="Search contracts..."
                class="luxury-input">
              <div class="luxury-input-underline"></div>
            </div>

            <div class="luxury-input-group">
              <div class="luxury-input-decoration">
                <svg class="luxury-input-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/>
                </svg>
              </div>
              <select
                [(ngModel)]="sortByField"
                (change)="filterAndSortContrats()"
                class="luxury-input">
                <option value="">Default Sorting</option>
                <option value="numContrat">Contract Number</option>
                <option value="partenaire">Partner</option>
                <option value="timeRemaining">Time Remaining</option>
                <option value="banned">Banishment Status</option>
              </select>
              <div class="luxury-input-underline"></div>
            </div>
          </div>

          <!-- Contracts Grid -->
          <div class="luxury-grid">
            <div *ngFor="let contrat of filteredContrats" class="luxury-item">
              <!-- Contract Header -->
              <div class="luxury-item-header">
                <div class="luxury-item-icon">
                  <svg viewBox="0 0 24 24">
                    <path fill="currentColor" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <h3 class="luxury-item-title">
                  {{ contrat.numContrat }}
                  <span *ngIf="contrat.banned" class="luxury-badge">BANNED</span>
                </h3>
              </div>

              <!-- Contract Details -->
              <div class="luxury-item-content">
                <div class="luxury-detail">
                  <div class="luxury-detail-icon">
                    <svg viewBox="0 0 24 24">
                      <path fill="currentColor" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="luxury-detail-label">Start Date</p>
                    <p class="luxury-detail-value">{{ contrat.startDate | date:'mediumDate' }}</p>
                  </div>
                </div>

                <div class="luxury-detail">
                  <div class="luxury-detail-icon">
                    <svg viewBox="0 0 24 24">
                      <path fill="currentColor" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="luxury-detail-label">End Date</p>
                    <p class="luxury-detail-value">{{ contrat.endDate | date:'mediumDate' }}</p>
                  </div>
                </div>

                <div class="luxury-detail">
                  <div class="luxury-detail-icon">
                    <svg viewBox="0 0 24 24">
                      <path fill="currentColor" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="luxury-detail-label">Partner</p>
                    <p class="luxury-detail-value">{{ contrat.partenaire?.name || 'Unknown' }}</p>
                  </div>
                </div>

                <div class="luxury-detail">
                  <div class="luxury-detail-icon">
                    <svg viewBox="0 0 24 24">
                      <path fill="currentColor" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="luxury-detail-label">Time Remaining</p>
                    <p class="luxury-detail-value" [class.luxury-expired]="contrat.timeRemaining === 'Expired'">
                      {{ contrat.timeRemaining }}
                    </p>
                  </div>
                </div>

                <div class="luxury-detail">
                  <div class="luxury-detail-icon">
                    <svg viewBox="0 0 24 24">
                      <path fill="currentColor" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
                    </svg>
                  </div>
                  <div>
                    <p class="luxury-detail-label">Signature Status</p>
                    <p class="luxury-detail-value" [class.luxury-valid]="contrat.signature" [class.luxury-invalid]="!contrat.signature">
                      {{ contrat.signature ? 'Valid' : 'Not Valid' }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- Contract Actions -->
              <div class="luxury-item-footer">
                <button
                  (click)="goToContratDetails(contrat)"
                  [disabled]="contrat.banned"
                  class="luxury-button">
                  <svg viewBox="0 0 24 24">
                    <path fill="currentColor" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  View Details
                </button>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div class="luxury-pagination">
            <div class="luxury-page-info">
              Showing page {{ page }} of {{ totalPages }}
            </div>
            <div class="luxury-page-controls">
              <button
                (click)="previousPage()"
                [disabled]="page === 1"
                class="luxury-page-button">
                <svg viewBox="0 0 24 24">
                  <path fill="currentColor" d="M15 19l-7-7 7-7"/>
                </svg>
                Previous
              </button>
              <button
                (click)="nextPage()"
                [disabled]="page === totalPages"
                class="luxury-page-button">
                Next
                <svg viewBox="0 0 24 24">
                  <path fill="currentColor" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Reuse the luxury styles from partnership component */
    .luxury-background {
      position: relative;
      min-height: 100vh;
      background: url('https://images.unsplash.com/photo-1517502884422-41eaead166d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80') no-repeat center center fixed;
      background-size: cover;
      font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
    }

    .luxury-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(10, 25, 47, 0.9), rgba(30, 60, 114, 0.9));
      z-index: 1;
    }

    .luxury-container {
      position: relative;
      z-index: 2;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 2rem;
    }

    .luxury-card {
      position: relative;
      width: 100%;
      max-width: 1200px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      overflow: hidden;
      padding: 2.5rem;
    }

    .luxury-header {
      padding: 0 0 2rem;
      text-align: center;
      position: relative;
    }

    .luxury-header-decoration {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, transparent, rgba(245, 200, 100, 0.5), transparent);
    }

    .luxury-divider {
      width: 100%;
      height: 10px;
    }

    .luxury-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      font-size: 1.8rem;
      font-weight: 600;
      color: #fff;
      margin: 0 0 0.5rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }

    .luxury-icon-main {
      width: 36px;
      height: 36px;
      color: #f5c864;
    }

    /* Form elements (reused from partnership) */
    .luxury-form-section {
      margin-bottom: 2rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }

    .luxury-input-group {
      position: relative;
      margin-bottom: 1.5rem;
    }

    .luxury-input-decoration {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    .luxury-input-icon {
      width: 20px;
      height: 20px;
      color: #f5c864;
      opacity: 0.8;
    }

    .luxury-input, select.luxury-input {
      width: 100%;
      padding: 0.85rem 1rem 0.85rem 3.5rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      color: #fff;
      font-size: 0.95rem;
      font-family: inherit;
      transition: all 0.3s ease;
      appearance: none;
    }

    select.luxury-input {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23f5c864'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 1rem center;
      background-size: 1rem;
    }

    .luxury-input:focus, select.luxury-input:focus {
      outline: none;
      border-color: rgba(245, 200, 100, 0.5);
      box-shadow: 0 0 0 2px rgba(245, 200, 100, 0.1);
      background: rgba(255, 255, 255, 0.08);
    }

    .luxury-input::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }

    .luxury-input-underline {
      position: absolute;
      bottom: -2px;
      left: 3.5rem;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, rgba(245, 200, 100, 0.6), transparent);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s ease;
    }

    .luxury-input:focus ~ .luxury-input-underline, 
    select.luxury-input:focus ~ .luxury-input-underline {
      transform: scaleX(1);
    }

    /* Contracts Grid */
    .luxury-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .luxury-item {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .luxury-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
      border-color: rgba(245, 200, 100, 0.3);
    }

    .luxury-item-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: rgba(255, 255, 255, 0.03);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .luxury-item-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: rgba(245, 200, 100, 0.1);
      border-radius: 8px;
    }

    .luxury-item-icon svg {
      width: 24px;
      height: 24px;
      color: #f5c864;
    }

    .luxury-item-title {
      font-size: 1.1rem;
      font-weight: 500;
      color: #fff;
      margin: 0;
      flex: 1;
    }

    .luxury-badge {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      font-size: 0.7rem;
      font-weight: 600;
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
      border-radius: 9999px;
      margin-left: 0.5rem;
    }

    .luxury-item-content {
      padding: 1.25rem;
    }

    .luxury-detail {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .luxury-detail:last-child {
      margin-bottom: 0;
    }

    .luxury-detail-icon {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      color: rgba(245, 200, 100, 0.7);
      margin-top: 2px;
    }

    .luxury-detail-icon svg {
      width: 100%;
      height: 100%;
    }

    .luxury-detail-label {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.7);
      margin: 0 0 0.25rem;
    }

    .luxury-detail-value {
      font-size: 1rem;
      font-weight: 500;
      color: #fff;
      margin: 0;
    }

    .luxury-expired {
      color: #ef4444 !important;
    }

    .luxury-valid {
      color: #10b981 !important;
    }

    .luxury-invalid {
      color: #ef4444 !important;
    }

    .luxury-item-footer {
      padding: 1rem;
      background: rgba(255, 255, 255, 0.03);
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      justify-content: flex-end;
    }

    .luxury-button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.65rem 1.25rem;
      background: rgba(245, 200, 100, 0.1);
      color: #f5c864;
      border: 1px solid rgba(245, 200, 100, 0.3);
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .luxury-button:hover {
      background: rgba(245, 200, 100, 0.2);
      border-color: rgba(245, 200, 100, 0.5);
    }

    .luxury-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .luxury-button svg {
      width: 18px;
      height: 18px;
    }

    /* Pagination */
    .luxury-pagination {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .luxury-page-info {
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.7);
    }

    .luxury-page-controls {
      display: flex;
      gap: 0.75rem;
    }

    .luxury-page-button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.65rem 1.25rem;
      background: rgba(255, 255, 255, 0.05);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .luxury-page-button:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
    }

    .luxury-page-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .luxury-page-button svg {
      width: 18px;
      height: 18px;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .luxury-grid {
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      }
    }

    @media (max-width: 768px) {
      .luxury-container {
        padding: 1rem;
      }
      
      .luxury-card {
        padding: 1.5rem;
      }
      
      .luxury-form-section {
        grid-template-columns: 1fr;
      }
      
      .luxury-grid {
        grid-template-columns: 1fr;
      }
      
      .luxury-pagination {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }
      
      .luxury-page-controls {
        justify-content: space-between;
      }
    }
  `]
})
export class AllContratsUserComponent {
  contrats: any[] = [];
  filteredContrats: any[] = [];
  searchTerm: string = '';
  sortByField: string = '';

  page: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;

  constructor(
    private contratService: ContratService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.page = parseInt(localStorage.getItem('currentPage') || '1', 10);
    this.fetchContrats();
  }

  fetchContrats() {
    this.contratService.getAllContrats().subscribe((data) => {
      this.contrats = data.map(contrat => {
        const endDate = new Date(contrat.endDate);
        const now = new Date();
        const diffInMs = endDate.getTime() - now.getTime();
        let timeRemaining = 'Expired';
  
        if (diffInMs > 0) {
          const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
          if (diffInDays >= 365) {
            const years = Math.floor(diffInDays / 365);
            timeRemaining = `${years} year(s)`;
          } else if (diffInDays >= 30) {
            const months = Math.floor(diffInDays / 30);
            timeRemaining = `${months} month(s)`;
          } else {
            timeRemaining = `${diffInDays} day(s)`;
          }
        }
  
        return {
          id: contrat.idContrat,
          numContrat: contrat.numContrat || 'N/A',
          startDate: contrat.startDate || 'Not specified',
          endDate: contrat.endDate || 'Not specified',
          partenaire: contrat.partenaire || { name: 'Unknown' },
          banned: contrat.banned || false,
          signature: !!contrat.signature,
          timeRemaining: timeRemaining
        };
      });
      this.totalPages = Math.ceil(this.contrats.length / this.itemsPerPage);
      this.filterAndSortContrats();
    });
  }

  filterAndSortContrats() {
    const term = this.searchTerm.toLowerCase();
    let filtered = this.contrats.filter(contrat =>
      contrat.numContrat.toLowerCase().includes(term) ||
      (contrat.partenaire?.name?.toLowerCase()?.includes(term) ?? false)
    );

    if (this.sortByField === 'numContrat') {
      filtered.sort((a, b) => a.numContrat.localeCompare(b.numContrat));
    } else if (this.sortByField === 'partenaire') {
      filtered.sort((a, b) => a.partenaire.name.localeCompare(b.partenaire.name));
    } else if (this.sortByField === 'timeRemaining') {
      filtered.sort((a, b) => {
        if (a.timeRemaining === 'Expired') return 1;
        if (b.timeRemaining === 'Expired') return -1;
        return a.timeRemaining.localeCompare(b.timeRemaining);
      });
    } else if (this.sortByField === 'banned') {
      filtered.sort((a, b) => {
        if (a.banned === b.banned) return 0;
        return a.banned ? -1 : 1;
      });
    }

    this.totalPages = Math.ceil(filtered.length / this.itemsPerPage);
    this.filteredContrats = filtered.slice(
      (this.page - 1) * this.itemsPerPage,
      this.page * this.itemsPerPage
    );
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      localStorage.setItem('currentPage', this.page.toString());
      this.filterAndSortContrats();
    }
  }

  previousPage() {
    if (this.page > 1) {
      this.page--;
      localStorage.setItem('currentPage', this.page.toString());
      this.filterAndSortContrats();
    }
  }

  goToContratDetails(contrat: any) {
    this.router.navigate([`/usercontratDetails/${contrat.id}`]);
  }
}