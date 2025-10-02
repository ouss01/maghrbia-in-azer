import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

interface Agency {
  id: number;
  city: string;
  address: string;
  phone: string;
  coordinates: string;
}

@Component({
  selector: "app-agency-finder",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="py-16 bg-white" id="find-agencies">
      <div class="max-w-7xl mx-auto px-4 md:px-6">
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <!-- Header -->
          <div class="p-6 bg-gradient-to-r from-primary to-secondary">
            <h2 class="text-2xl font-bold text-white flex items-center gap-2">
              <svg class="w-6 h-6 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
              </svg>
              Find Our Agencies
            </h2>
          </div>
          
          <!-- Content -->
          <div class="grid grid-cols-1 lg:grid-cols-5 gap-6 p-6">
            <!-- Agency List -->
            <div class="lg:col-span-2 space-y-4">
              <!-- Search Bar -->
              <div class="relative">
                <svg 
                  class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 stroke-current fill-none stroke-2" 
                  viewBox="0 0 24 24"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <input
                  type="text"
                  [(ngModel)]="searchTerm"
                  (input)="filterAgencies()"
                  placeholder="Search by city or address..."
                  class="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
              </div>

              <!-- Agency Cards -->
              <div class="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                <button
                  *ngFor="let agency of filteredAgencies"
                  (click)="selectAgency(agency)"
                  [class]="'w-full text-left p-4 rounded-lg transition-all ' + 
                    (selectedAgency?.id === agency.id ? 'bg-primary text-white' : 'bg-gray-50 hover:bg-gray-100')"
                >
                  <div class="flex items-start gap-3">
                    <svg 
                      [class]="'w-5 h-5 stroke-current fill-none stroke-2 ' + 
                        (selectedAgency?.id === agency.id ? 'text-white' : 'text-primary')"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
                    </svg>
                    <div>
                      <h3 class="font-semibold">{{ agency.city }}</h3>
                      <p [class]="selectedAgency?.id === agency.id ? 'text-white/90' : 'text-gray-600'">
                        {{ agency.address }}
                      </p>
                      <p [class]="selectedAgency?.id === agency.id ? 'text-white/90' : 'text-gray-600'" class="mt-1">
                        {{ agency.phone }}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <!-- Map -->
            <div class="lg:col-span-3 rounded-lg overflow-hidden h-[400px] bg-gray-100">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                [src]="getMapUrl()"
                allowFullScreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Agency Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AgencyFinderComponent implements OnInit {
  searchTerm = "";
  selectedAgency: Agency | null = null;
  filteredAgencies: Agency[] = [];
  
  agencies: Agency[] = [
    {
      id: 1,
      city: "Tunis",
      address: "15 Avenue Habib Bourguiba, Tunis 1001",
      phone: "+216 71 123 456",
      coordinates: "36.799929,10.181531"
    },
    {
      id: 2,
      city: "Sousse",
      address: "25 Avenue 14 Janvier, Sousse 4000",
      phone: "+216 73 234 567",
      coordinates: "35.825603,10.640630"
    },
    {
      id: 3,
      city: "Sfax",
      address: "10 Route de Tunis, Sfax 3000",
      phone: "+216 74 345 678",
      coordinates: "34.740556,10.760278"
    }
  ];

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.selectedAgency = this.agencies[0];
    this.filteredAgencies = this.agencies;
  }

  filterAgencies() {
    const term = this.searchTerm.toLowerCase();
    this.filteredAgencies = this.agencies.filter(agency =>
      agency.city.toLowerCase().includes(term) ||
      agency.address.toLowerCase().includes(term)
    );
  }

  selectAgency(agency: Agency) {
    this.selectedAgency = agency;
  }

  getMapUrl(): SafeResourceUrl {
    if (!this.selectedAgency) {
      return this.sanitizer.bypassSecurityTrustResourceUrl("");
    }
    
    const baseUrl = "https://www.google.com/maps/embed/v1/place";
    const params = new URLSearchParams({
      key: "AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8",
      q: this.selectedAgency.coordinates,
      zoom: "15"
    });

    return this.sanitizer.bypassSecurityTrustResourceUrl(`${baseUrl}?${params.toString()}`);
  }
}