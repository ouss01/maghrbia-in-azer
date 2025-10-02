import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

interface InsuranceCategory {
  type: "health" | "car" | "home" | "life";
  title: string;
  description: string;
  iconPath: string;
  iconColor: string;
  iconBgColor: string;
}

@Component({
  selector: "app-insurance-categories",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-16 md:py-20 bg-gray-50" id="services">
      <div class="max-w-7xl mx-auto px-4 md:px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div 
            *ngFor="let category of categories"
            class="bg-white p-6 md:p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            (click)="navigateToQuote(category.type)"
          >
            <!-- Icon -->
            <div 
              class="w-14 h-14 rounded-full flex items-center justify-center"
              [style.backgroundColor]="category.iconBgColor"
            >
              <svg 
                [style.color]="category.iconColor"
                class="w-7 h-7 stroke-current fill-none stroke-2"
                viewBox="0 0 24 24"
              >
                <path [attr.d]="category.iconPath"/>
              </svg>
            </div>

            <!-- Content -->
            <h3 class="text-2xl font-semibold text-gray-800 mt-6">
              {{ category.title }}
            </h3>
            <p class="mt-4 text-gray-600">
              {{ category.description }}
            </p>

            <!-- Button -->
            <div 
              class="mt-6 font-semibold flex items-center gap-2 group transition-all duration-300"
              [style.color]="category.iconColor"
            >
              Learn More
              <svg 
                class="w-5 h-5 stroke-current fill-none stroke-2 group-hover:translate-x-1 transition-transform duration-300"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14m-7-7l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class InsuranceCategoriesComponent {
  categories: InsuranceCategory[] = [
    {
      type: "health",
      title: "Health Insurance",
      description: "Comprehensive health coverage for you and your family, ensuring access to quality healthcare when you need it most.",
      iconPath: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
      iconColor: "#004A8D",
      iconBgColor: "rgba(0, 74, 141, 0.1)"
    },
    {
      type: "car",
      title: "Car Insurance",
      description: "Protection for your vehicle with flexible coverage options and competitive rates to keep you moving forward.",
      iconPath: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
      iconColor: "#F38F1D",
      iconBgColor: "rgba(243, 143, 29, 0.1)"
    },
    {
      type: "home",
      title: "Home Insurance",
      description: "Protect your home and belongings with comprehensive coverage against damage, theft, and natural disasters.",
      iconPath: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
      iconColor: "#004A8D",
      iconBgColor: "rgba(0, 74, 141, 0.1)"
    },
    {
      type: "life",
      title: "Life Insurance",
      description: "Secure your family's future with our life insurance plans, providing financial protection and peace of mind.",
      iconPath: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      iconColor: "#004A8D",
      iconBgColor: "rgba(0, 74, 141, 0.1)"
    }
  ];

  constructor(private router: Router) {}

  navigateToQuote(type: "health" | "car" | "home" | "life") {
    this.router.navigate(["/quote"], { queryParams: { type } });
  }
}