import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterModule } from "@angular/router";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";

interface FormData {
  location: string;
  description: string;
  phoneNumber: string;
  insuranceType: string;
  report: File | null;
}

@Component({
  selector: "app-new-damage-report",
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm">
        <div class="container mx-auto px-6 py-4">
          <a
            routerLink="/"
            class="text-gray-600 hover:text-gray-900 flex items-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </a>
        </div>
      </nav>

      <!-- Main Content -->
      <div class="container mx-auto px-6 py-8">
        <div class="max-w-2xl mx-auto">
          <div class="bg-white rounded-xl shadow-sm p-8">
            <h1 class="text-2xl font-bold text-gray-900 mb-8">Report Damage</h1>

            <form [formGroup]="reportForm" (ngSubmit)="onSubmit()" class="space-y-6">
              <!-- Insurance Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700">Insurance Type</label>
                <div class="mt-1 relative">
                  <svg class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                  <select
                    formControlName="insuranceType"
                    [class]="'pl-10 block w-full rounded-md shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50 ' + 
                      (hasError('insuranceType') ? 'border-red-500' : 'border-gray-300')"
                  >
                    <option value="">Select insurance type</option>
                    <option *ngFor="let type of insuranceTypes" [value]="type.value">
                      {{ type.label }}
                    </option>
                  </select>
                </div>
                <p *ngIf="hasError('insuranceType')" class="mt-1 text-sm text-red-500">
                  {{ getError('insuranceType') }}
                </p>
              </div>

              <!-- Location -->
              <div>
                <label class="block text-sm font-medium text-gray-700">Location</label>
                <input
                  type="text"
                  formControlName="location"
                  [class]="'mt-1 block w-full rounded-md shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50 ' +
                    (hasError('location') ? 'border-red-500' : 'border-gray-300')"
                  placeholder="Enter the location of damage"
                />
                <p *ngIf="hasError('location')" class="mt-1 text-sm text-red-500">
                  {{ getError('location') }}
                </p>
              </div>

              <!-- Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  formControlName="description"
                  rows="4"
                  [class]="'mt-1 block w-full rounded-md shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50 ' +
                    (hasError('description') ? 'border-red-500' : 'border-gray-300')"
                  placeholder="Describe the damage in detail"
                ></textarea>
                <p *ngIf="hasError('description')" class="mt-1 text-sm text-red-500">
                  {{ getError('description') }}
                </p>
              </div>

              <!-- Phone Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700">Phone Number</label>
                <input
                  type="tel"
                  formControlName="phoneNumber"
                  [class]="'mt-1 block w-full rounded-md shadow-sm focus:border-[#004A8D] focus:ring focus:ring-[#004A8D] focus:ring-opacity-50 ' +
                    (hasError('phoneNumber') ? 'border-red-500' : 'border-gray-300')"
                  placeholder="Enter your phone number"
                />
                <p *ngIf="hasError('phoneNumber')" class="mt-1 text-sm text-red-500">
                  {{ getError('phoneNumber') }}
                </p>
              </div>

              <!-- File Upload -->
              <div>
                <label class="block text-sm font-medium text-gray-700">Upload Report (PDF)</label>
                <div class="mt-1">
                  <div [class]="'flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ' +
                    (hasError('report') ? 'border-red-500' : 'border-gray-300')"
                  >
                    <div class="space-y-1 text-center">
                      <svg class="mx-auto h-12 w-12 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                      </svg>
                      <div class="flex text-sm text-gray-600">
                        <label
                          class="relative cursor-pointer rounded-md bg-white font-medium text-[#004A8D] focus-within:outline-none focus-within:ring-2 focus-within:ring-[#004A8D] focus-within:ring-offset-2 hover:text-[#004A8D]/80"
                        >
                          <span>Upload a file</span>
                          <input
                            #fileInput
                            type="file"
                            accept=".pdf"
                            class="sr-only"
                            (change)="onFileChange($event)"
                          />
                        </label>
                        <p class="pl-1">or drag and drop</p>
                      </div>
                      <p class="text-xs text-gray-500">PDF up to 10MB</p>
                    </div>
                  </div>
                  <p *ngIf="hasError('report')" class="mt-1 text-sm text-red-500">
                    {{ getError('report') }}
                  </p>
                  <p *ngIf="selectedFile" class="mt-2 text-sm text-green-600">
                    Selected file: {{ selectedFile.name }}
                  </p>
                </div>
              </div>

              <!-- Submit Section -->
              <div class="flex items-center justify-between pt-4">
                <div class="flex items-center text-sm text-gray-500">
                  <svg class="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  All fields are required
                </div>
                <button
                  type="submit"
                  class="bg-[#004A8D] text-white px-6 py-2 rounded-lg hover:bg-[#004A8D]/90 transition flex items-center gap-2"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class NewDamageReportComponent {
  reportForm: FormGroup;
  selectedFile: File | null = null;
  
  insuranceTypes = [
    { value: 'health', label: 'Health Insurance' },
    { value: 'car', label: 'Car Insurance' },
    { value: 'home', label: 'Home Insurance' },
    { value: 'life', label: 'Life Insurance' }
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.reportForm = this.fb.group({
      location: ['', Validators.required],
      description: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{8,}$')]],
      insuranceType: ['', Validators.required],
      report: [null, Validators.required]
    });
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file && file.type === 'application/pdf') {
      this.selectedFile = file;
      this.reportForm.patchValue({ report: file });
      this.reportForm.get('report')?.updateValueAndValidity();
    } else {
      this.selectedFile = null;
      this.reportForm.patchValue({ report: null });
      this.reportForm.get('report')?.setErrors({ 
        invalidType: 'Please upload a PDF file' 
      });
    }
  }

  hasError(field: string): boolean {
    const control = this.reportForm.get(field);
    return Boolean(control && control.touched && control.errors);
  }

  getError(field: string): string {
    const control = this.reportForm.get(field);
    if (control?.errors) {
      if (control.errors['required']) return `${field} is required`;
      if (control.errors['pattern']) return 'Please enter a valid phone number';
      if (control.errors['invalidType']) return control.errors['invalidType'];
    }
    return '';
  }

  onSubmit() {
    if (this.reportForm.valid) {
      const formValue = this.reportForm.value;
      const reportId = `DR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
      
      // Navigate to success page with form data
      this.router.navigate(['/report/submitted'], { 
        state: { 
          formData: formValue,
          reportId,
          submittedDate: new Date().toLocaleDateString()
        }
      });
    } else {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.reportForm.controls).forEach(key => {
        const control = this.reportForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}