import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule } from "@angular/router";

@Component({
  selector: "app-damage-report-cta",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="py-16 bg-gray-50" id="report-damage">
      <div class="max-w-7xl mx-auto px-4 md:px-6">
        <div class="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 md:p-12">
          <!-- Content Container -->
          <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <!-- Icon and Text -->
            <div class="flex-1 text-white">
              <div class="flex items-center gap-4 mb-6">
                <svg class="w-12 h-12 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                  <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
                <h2 class="text-3xl font-bold">Need to Report Damage?</h2>
              </div>
              <p class="text-lg text-white/90 mb-8 md:mb-0">
                Our streamlined process makes it easy to report damage and track your claim. Submit your report online and get updates in real-time.
              </p>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 md:gap-6">
              <a 
                routerLink="/report/new"
                class="px-6 py-3 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2 min-w-[200px]"
              >
                <svg class="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                  <path d="M12 4v16m8-8H4"/>
                </svg>
                Submit New Report
              </a>
              <a 
                routerLink="/report/track"
                class="px-6 py-3 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-colors duration-300 flex items-center justify-center gap-2 min-w-[200px]"
              >
                <svg class="w-5 h-5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                Track Existing Report
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class DamageReportCtaComponent {
  constructor(private router: Router) {}
}