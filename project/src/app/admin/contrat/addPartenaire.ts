import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PartenaireService } from './partenaire.service';

@Component({
  selector: 'app-add-partenaire',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div class="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- Header Section -->
        <div class="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-6">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold flex items-center gap-3">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              Add New Partner
            </h2>
          </div>
        </div>

        <!-- Form Section -->
        <form (ngSubmit)="addPartenaire()" #partenaireForm="ngForm" class="p-6 space-y-6">
          <!-- Partner Name -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Partner Name *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="newPartenaire.name"
                name="name"
                placeholder="Enter partner name"
                required
                minlength="3"
                #name="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>
            <div *ngIf="name.invalid && name.touched" class="text-sm text-red-600">
              Name must be at least 3 characters
            </div>
          </div>

          <!-- Contact Information -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Contact Information *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="newPartenaire.contactInfo"
                name="contactInfo"
                placeholder="Phone number (8-15 digits)"
                required
                pattern="\d{8,15}"
                #contactInfo="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>
            <div *ngIf="contactInfo.invalid && contactInfo.touched" class="text-sm text-red-600">
              Please enter a valid phone number (8-15 digits)
            </div>
          </div>

          <!-- Email -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Email *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <input
                type="email"
                [(ngModel)]="newPartenaire.gmail"
                name="gmail"
                placeholder="Enter email address"
                required
                #gmail="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>
            <div *ngIf="gmail.invalid && gmail.touched" class="text-sm text-red-600">
              Please enter a valid email address
            </div>
          </div>

          <!-- Service Type -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Service Type *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <input
                type="text"
                [(ngModel)]="newPartenaire.typeDeService"
                name="typeDeService"
                placeholder="Enter service type"
                required
                #typeDeService="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
            </div>
            <div *ngIf="typeDeService.invalid && typeDeService.touched" class="text-sm text-red-600">
              Service type is required
            </div>
          </div>

          <!-- Description -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Description *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"/>
                </svg>
              </div>
              <textarea
                [(ngModel)]="newPartenaire.description"
                name="description"
                placeholder="Enter description"
                required
                #description="ngModel"
                rows="3"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"></textarea>
            </div>
            <div *ngIf="description.invalid && description.touched" class="text-sm text-red-600">
              Description is required
            </div>
          </div>

          <!-- Image Upload -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Partner Image *</label>
            <div 
              class="relative border-2 border-dashed border-gray-300 rounded-xl p-6 text-center transition-all duration-300"
              [class.border-blue-500]="isDragOver"
              [class.bg-blue-50]="isDragOver"
              (dragover)="onDragOver($event)"
              (dragleave)="onDragLeave($event)"
              (drop)="onDrop($event)">
              
              <div class="flex flex-col items-center justify-center gap-2">
                <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                
                <div class="text-sm text-gray-600">
                  <p class="font-medium">Drag and drop your image here</p>
                  <p class="text-xs">or</p>
                </div>
                
                <label for="fileInput" class="cursor-pointer">
                  <span class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
                    Browse Files
                  </span>
                  <input 
                    type="file" 
                    id="fileInput" 
                    class="hidden" 
                    accept="image/*"
                    (change)="onFileSelected($event)">
                </label>
                
                <p *ngIf="fileName" class="text-sm text-gray-900 mt-2">
                  Selected: {{ fileName }}
                </p>
              </div>
            </div>
            <div *ngIf="!newPartenaire.photo && partenaireForm.submitted" class="text-sm text-red-600">
              Please select an image
            </div>
          </div>

          <!-- Status -->
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Status *</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <select
                [(ngModel)]="newPartenaire.status"
                name="status"
                required
                #status="ngModel"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 bg-white">
                <option value="" disabled selected>Select status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="refused">Refused</option>
              </select>
            </div>
            <div *ngIf="status.invalid && status.touched" class="text-sm text-red-600">
              Please select a status
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              Add Partner
            </button>
            <button
              type="button"
              (click)="goToList()"
              class="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
              View Partners
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb {
      background: #c1c1c1;
      border-radius: 4px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: #a8a8a8;
    }
    
    /* Smooth transitions */
    .transition-all {
      transition-property: all;
      transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
      transition-duration: 150ms;
    }
    
    /* Hover effects */
    .hover-scale {
      transition: transform 0.2s ease-in-out;
    }
    
    .hover-scale:hover {
      transform: scale(1.05);
    }
  `]
})
export class AddPartenaireComponent {
  newPartenaire = {
    name: '',
    contactInfo: '',
    gmail: '',
    typeDeService: '',
    description: '',
    photo: null as File | null,
    status: '',
    msgDate: '',
    msgSigne: ''
  };

  fileName: string = '';
  isDragOver: boolean = false;

  constructor(private partenaireService: PartenaireService, private router: Router) {}

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFile(files[0]);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  handleFile(file: File) {
    if (file.type.startsWith('image/')) {
      this.newPartenaire.photo = file;
      this.fileName = file.name;
    } else {
      alert('Please select a valid image file.');
      this.newPartenaire.photo = null;
      this.fileName = '';
    }
  }

  addPartenaire() {
    // Vérification des champs requis
    if (!this.newPartenaire.name || this.newPartenaire.name.length < 3) {
      alert('Please enter a valid partner name (at least 3 characters).');
      return;
    }
    if (!this.newPartenaire.contactInfo || !/^\d{8,15}$/.test(this.newPartenaire.contactInfo)) {
      alert('Please enter a valid phone number (8-15 digits).');
      return;
    }
    if (!this.newPartenaire.gmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.newPartenaire.gmail)) {
      alert('Please enter a valid email address.');
      return;
    }
    if (!this.newPartenaire.typeDeService) {
      alert('Please enter a service type.');
      return;
    }
    if (!this.newPartenaire.description) {
      alert('Please enter a description.');
      return;
    }
    if (!this.newPartenaire.photo) {
      alert('Please select an image.');
      return;
    }
    if (!this.newPartenaire.status) {
      alert('Please select a status.');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.newPartenaire.name);
    formData.append('contactInfo', this.newPartenaire.contactInfo);
    formData.append('gmail', this.newPartenaire.gmail);
    formData.append('typeDeService', this.newPartenaire.typeDeService);
    formData.append('description', this.newPartenaire.description);
    formData.append('photo', this.newPartenaire.photo);
    formData.append('status', this.newPartenaire.status);
    
    if (this.newPartenaire.msgDate) formData.append('msgDate', this.newPartenaire.msgDate);
    if (this.newPartenaire.msgSigne) formData.append('msgSigne', this.newPartenaire.msgSigne);

    this.partenaireService.addPartenaire(formData).subscribe({
      next: (partenaireAjoute: any) => {
        alert('Partner added successfully!');
        const assignContract = confirm("Would you like to assign a contract to this partner?");
        if (assignContract) {
          this.router.navigate(['/admin/addContrat'], { 
            queryParams: { partenaireId: partenaireAjoute.partenaireId } 
          });
        } else {
          this.router.navigate(['/admin/allUsersAdmin']);
        }
      },
      
    });
  }
  
  goToList() {
    this.router.navigate(['/admin/allUsersAdmin']);
  }
}