import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { 
  Quote, 
  PersonalInfo, 
  CoverageDetails, 
  QuoteCalculation 
} from '../models/quote.model';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {
  private currentQuoteSubject = new BehaviorSubject<Partial<Quote> | null>(null);
  currentQuote$ = this.currentQuoteSubject.asObservable();

  private readonly STORAGE_KEY = 'current_quote';

  constructor() {
    this.loadSavedQuote();
  }

  private loadSavedQuote() {
    const savedQuote = localStorage.getItem(this.STORAGE_KEY);
    if (savedQuote) {
      try {
        const quote = JSON.parse(savedQuote);
        this.currentQuoteSubject.next(quote);
      } catch (error) {
        console.error('Error loading saved quote:', error);
        localStorage.removeItem(this.STORAGE_KEY);
      }
    }
  }

  getCurrentQuote(): Partial<Quote> | null {
    return this.currentQuoteSubject.value;
  }

  updatePersonalInfo(info: PersonalInfo): void {
    const currentQuote = this.getCurrentQuote() || {};
    const updatedQuote = { ...currentQuote, personalInfo: info };
    this.saveQuote(updatedQuote);
  }

  updateCoverageDetails(details: CoverageDetails): void {
    const currentQuote = this.getCurrentQuote() || {};
    const updatedQuote = { ...currentQuote, coverageDetails: details };
    this.saveQuote(updatedQuote);
  }

  private saveQuote(quote: Partial<Quote>): void {
    this.currentQuoteSubject.next(quote);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(quote));
  }

  calculatePremium(coverageDetails: CoverageDetails, personalInfo: PersonalInfo): Promise<QuoteCalculation> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const basePremium = this.calculateBasePremium(coverageDetails, personalInfo);
        const additionalCoverage = this.calculateAdditionalCoverage(coverageDetails);
        const discounts = this.calculateDiscounts(personalInfo);

        const monthlyPremium = (basePremium + additionalCoverage - discounts) / 12;
        const yearlyPremium = monthlyPremium * 12;

        resolve({
          monthlyPremium,
          yearlyPremium,
          coverageBreakdown: {
            basePremium,
            additionalCoverage,
            discounts
          },
          savingsOpportunities: this.getSavingsOpportunities(coverageDetails)
        });
      }, 1000);
    });
  }

  private calculateBasePremium(coverage: CoverageDetails, personal: PersonalInfo): number {
    const baseAmount = coverage.coverageAmount * 0.02;
    const ageMultiplier = this.calculateAgeMultiplier(personal.dateOfBirth);
    return baseAmount * ageMultiplier;
  }

  private calculateAgeMultiplier(dateOfBirth: Date): number {
    const age = new Date().getFullYear() - new Date(dateOfBirth).getFullYear();
    if (age < 25) return 1.5;
    if (age < 35) return 1.2;
    if (age < 50) return 1.0;
    return 1.3;
  }

  private calculateAdditionalCoverage(coverage: CoverageDetails): number {
    return coverage.additionalCoverage.length * 100;
  }

  private calculateDiscounts(personal: PersonalInfo): number {
    // Simplified discount logic
    return 200;
  }

  private getSavingsOpportunities(coverage: CoverageDetails): string[] {
    return [
      'Bundle multiple insurance types for up to 15% savings',
      'Install security systems for additional discounts',
      'Complete our safe driver course for reduced premiums'
    ];
  }

  clearQuote(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    this.currentQuoteSubject.next(null);
  }
}