export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export type InsuranceType = 'health' | 'car' | 'home' | 'life';

export interface InsuranceOption {
  id: string;
  type: InsuranceType;
  title: string;
  description: string;
  icon: string;
  minCoverage: number;
  maxCoverage: number;
  basePrice: number;
}

export interface CoverageDetails {
  insuranceType: InsuranceType;
  coverageAmount: number;
  deductible: number;
  additionalCoverage: string[];
}

export interface QuoteCalculation {
  monthlyPremium: number;
  yearlyPremium: number;
  coverageBreakdown: {
    basePremium: number;
    additionalCoverage: number;
    discounts: number;
  };
  savingsOpportunities?: string[];
}

export interface Quote {
  id: string;
  personalInfo: PersonalInfo;
  coverageDetails: CoverageDetails;
  calculation: QuoteCalculation;
  createdAt: Date;
  expiresAt: Date;
  status: 'draft' | 'complete' | 'expired';
}