  import { Component } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { FormsModule } from '@angular/forms';
  import { Router } from '@angular/router';
  import { PartenaireService } from './partenaire.service';


  @Component({
    selector: 'app-partnership',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
      <div class="luxury-background">
        <div class="luxury-overlay"></div>
        <div class="luxury-container">
          <div class="luxury-card">
            <!-- Header with decorative elements -->
            <div class="luxury-header">
              <div class="luxury-header-decoration">
                <svg viewBox="0 0 100 10" class="luxury-divider">
                  <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(245, 200, 100, 0.3)" stroke-width="2"/>
                </svg>
              </div>
              <h1 class="luxury-title">
                <svg class="luxury-icon-main" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,2L4,7V20H20V7L12,2M12,8.5C14.21,8.5 16,10.29 16,12.5C16,14.71 14.21,16.5 12,16.5C9.79,16.5 8,14.71 8,12.5C8,10.29 9.79,8.5 12,8.5M12,11.5C11.45,11.5 11,11.95 11,12.5C11,13.05 11.45,13.5 12,13.5C12.55,13.5 13,13.05 13,12.5C13,11.95 12.55,11.5 12,11.5M18,18H6V16.88C6,14.04 9.97,12.5 12,12.5C14.03,12.5 18,14.04 18,16.88V18Z"/>
                </svg>
                Strategic Partnership Request
              </h1>
              <p class="luxury-subtitle">Join our exclusive network of premium partners</p>
            </div>

            <!-- Main form -->
            <form (ngSubmit)="addPartenaire()" #partenaireForm="ngForm" class="luxury-form">
              <!-- Form sections with elegant dividers -->
              <div class="luxury-form-section">
                <h3 class="luxury-section-title">
                  <svg class="luxury-section-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
                  </svg>
                  Partner Information
                </h3>
                
                <div class="luxury-input-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M12,3A4,4 0 0,1 16,7A4,4 0 0,1 12,11A4,4 0 0,1 8,7A4,4 0 0,1 12,3M16,13.54C16,14.6 15.72,17.07 13.81,19.83L13,15L13.94,13.12C13.32,13.05 12.67,13 12,13C11.33,13 10.68,13.05 10.06,13.12L11,15L10.19,19.83C8.28,17.07 8,14.6 8,13.54C5.61,14.24 4,15.5 4,17V21H20V17C20,15.5 18.4,14.24 16,13.54Z"/>
                    </svg>
                  </div>
                  <input 
                    type="text" 
                    [(ngModel)]="newPartenaire.name" 
                    name="name" 
                    placeholder="Organization Name" 
                    required minlength="3" 
                    #name="ngModel"
                    class="luxury-input">
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="name.invalid && name.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Organization name must be at least 3 characters
                </div>

                <div class="luxury-input-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                    </svg>
                  </div>
                  <input 
                    type="text" 
                    [(ngModel)]="newPartenaire.contactInfo" 
                    name="contactInfo" 
                    placeholder="Contact Number" 
                    required pattern="\d{8,15}" 
                    #contactInfo="ngModel"
                    class="luxury-input">
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="contactInfo.invalid && contactInfo.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please enter a valid 8-15 digit phone number
                </div>

                <div class="luxury-input-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z"/>
                    </svg>
                  </div>
                  <input 
                    type="email" 
                    [(ngModel)]="newPartenaire.gmail" 
                    name="gmail" 
                    placeholder="Corporate Email" 
                    required 
                    #gmail="ngModel"
                    class="luxury-input">
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="gmail.invalid && gmail.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please enter a valid corporate email address
                </div>
              </div>

              <div class="luxury-divider-line">
                <svg viewBox="0 0 100 10" class="luxury-divider">
                  <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(245, 200, 100, 0.3)" stroke-width="2"/>
                </svg>
              </div>

              <div class="luxury-form-section">
                <h3 class="luxury-section-title">
                  <svg class="luxury-section-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M18,14H20V17H23V19H20V22H18V19H15V17H18V14M4,3H18A2,2 0 0,1 20,5V12.08C18.45,11.82 16.92,12.18 15.68,13H12V17H13.08C12.97,17.68 12.97,18.35 13.08,19H4A2,2 0 0,1 2,17V5A2,2 0 0,1 4,3M4,7V11H10V7H4M12,7V11H18V7H12M4,13V17H10V13H4Z"/>
                  </svg>
                  Service Details
                </h3>

                <div class="luxury-input-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L5,8.09V15.91L12,19.85L19,15.91V8.09L12,4.15Z"/>
                    </svg>
                  </div>
                  <input 
                    type="text" 
                    [(ngModel)]="newPartenaire.typeDeService" 
                    name="typeDeService" 
                    placeholder="Service Category" 
                    required 
                    #typeDeService="ngModel"
                    class="luxury-input">
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="typeDeService.invalid && typeDeService.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please specify your service category
                </div>

                <div class="luxury-input-group luxury-textarea-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M18.5,4L19.66,8.35L18.7,8.61C18.25,7.74 17.79,6.87 17.26,6.43C16.73,6 16.11,6 15.5,6H13V16.5C13,17 13,17.5 13.33,17.75C13.67,18 14.33,18 15,18V19H9V18C9.67,18 10.33,18 10.67,17.75C11,17.5 11,17 11,16.5V6H8.5C7.89,6 7.27,6 6.74,6.43C6.21,6.87 5.75,7.74 5.3,8.61L4.34,8.35L5.5,4H18.5Z"/>
                    </svg>
                  </div>
                  <textarea 
                    [(ngModel)]="newPartenaire.description" 
                    name="description" 
                    placeholder="Service Description (50+ characters)" 
                    required minlength="50"
                    #description="ngModel"
                    class="luxury-textarea"></textarea>
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="description.invalid && description.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please provide a detailed description (at least 50 characters)
                </div>
              </div>

              <div class="luxury-divider-line">
                <svg viewBox="0 0 100 10" class="luxury-divider">
                  <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(245, 200, 100, 0.3)" stroke-width="2"/>
                </svg>
              </div>

              <div class="luxury-form-section">
                <h3 class="luxury-section-title">
                  <svg class="luxury-section-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
                  </svg>
                  Partnership Timeline
                </h3>

                <div class="luxury-input-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M9,10H7V12H9V10M13,10H11V12H13V10M17,10H15V12H17V10M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V8H19V19Z"/>
                    </svg>
                  </div>
                  <input 
                    type="text" 
                    [(ngModel)]="newPartenaire.msgDate" 
                    name="msgDate" 
                    placeholder="Proposed Timeline (e.g., Q2 2024 - Q4 2025)" 
                    required 
                    #msgDate="ngModel"
                    class="luxury-input">
                  <div class="luxury-input-underline"></div>
                </div>
                <div *ngIf="msgDate.invalid && msgDate.touched" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please provide your proposed timeline
                </div>

                <div class="luxury-input-group luxury-textarea-group">
                  <div class="luxury-input-decoration">
                    <svg class="luxury-input-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M18.5,4L19.66,8.35L18.7,8.61C18.25,7.74 17.79,6.87 17.26,6.43C16.73,6 16.11,6 15.5,6H13V16.5C13,17 13,17.5 13.33,17.75C13.67,18 14.33,18 15,18V19H9V18C9.67,18 10.33,18 10.67,17.75C11,17.5 11,17 11,16.5V6H8.5C7.89,6 7.27,6 6.74,6.43C6.21,6.87 5.75,7.74 5.3,8.61L4.34,8.35L5.5,4H18.5Z"/>
                    </svg>
                  </div>
                  <textarea 
                    [(ngModel)]="newPartenaire.msgSigne" 
                    name="msgSigne" 
                    placeholder="Strategic Objectives (Optional)"
                    #msgSigne="ngModel"
                    class="luxury-textarea"></textarea>
                  <div class="luxury-input-underline"></div>
                </div>
              </div>

              <div class="luxury-divider-line">
                <svg viewBox="0 0 100 10" class="luxury-divider">
                  <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(245, 200, 100, 0.3)" stroke-width="2"/>
                </svg>
              </div>

              <!-- Premium file upload -->
              <div class="luxury-form-section">
                <h3 class="luxury-section-title">
                  <svg class="luxury-section-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                  </svg>
                  Brand Assets
                </h3>

                <div class="luxury-dropzone" 
                    (dragover)="onDragOver($event)" 
                    (dragleave)="onDragLeave($event)" 
                    (drop)="onDrop($event)"
                    [class.luxury-dragover]="isDragOver">
                  <div class="luxury-dropzone-content">
                    <svg class="luxury-dropzone-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M8,13V19H16V13H8Z"/>
                    </svg>
                    <div class="luxury-dropzone-text">
                      <p class="luxury-dropzone-title">Upload Brand Logo</p>
                      <p class="luxury-dropzone-subtitle">PNG, JPG up to 5MB</p>
                    </div>
                    <input 
                      type="file" 
                      (change)="onFileSelected($event)" 
                      name="photo" 
                      accept="image/*" 
                      style="display: none;" 
                      id="fileInput">
                    <label for="fileInput" class="luxury-dropzone-button">
                      <svg class="luxury-dropzone-button-icon" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M14,13V17H10V13H7L12,8L17,13H14M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2Z"/>
                      </svg>
                      Select File
                    </label>
                  </div>
                  <div *ngIf="fileName" class="luxury-dropzone-preview">
                    <svg class="luxury-dropzone-preview-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20M10.92,12.31L7.5,17H15.08L11.67,12.31L10,14.17L10.92,12.31Z"/>
                    </svg>
                    <span class="luxury-dropzone-filename">{{ fileName }}</span>
                    <button class="luxury-dropzone-remove" (click)="removeFile()">
                      <svg viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div *ngIf="!newPartenaire.photo && partenaireForm.submitted" class="luxury-error-message">
                  <svg class="luxury-error-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                  </svg>
                  Please upload your brand logo
                </div>
              </div>

              <!-- Terms and submit -->
              <div class="luxury-form-footer">
                <div class="luxury-terms">
                  <label class="luxury-checkbox">
                    <input type="checkbox" [(ngModel)]="termsAccepted" name="terms" required #terms="ngModel">
                    <span class="luxury-checkbox-checkmark">
                      <svg viewBox="0 0 24 24" *ngIf="termsAccepted">
                        <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
                      </svg>
                    </span>
                    <span class="luxury-terms-text">
                      I agree to the <a (click)="showTerms()" class="luxury-terms-link">Terms & Conditions</a> and Privacy Policy
                    </span>
                  </label>
                  <div *ngIf="terms.invalid && partenaireForm.submitted" class="luxury-error-message">
                    <svg class="luxury-error-icon" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/>
                    </svg>
                    You must accept the terms and conditions
                  </div>
                </div>

                <button type="submit" class="luxury-submit-button">
                  <span>Submit Partnership Request</span>
                  <svg class="luxury-submit-icon" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M3,13H11V3H3V13M3,21H11V15H3V21M13,21H21V11H13V21M13,3V9H21V3H13Z"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Luxury Modal -->
      <div class="luxury-modal-overlay" *ngIf="isTermsVisible" (click)="hideTerms()">
        <div class="luxury-modal" (click)="$event.stopPropagation()">
          <div class="luxury-modal-header">
            <h3 class="luxury-modal-title">
              <svg class="luxury-modal-title-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,11.99H19V10.9C17.9,10.9 16.9,10.58 16,10.05V8.06C16.94,8.59 17.94,8.9 19,8.9V6.92C16.14,6.92 13.59,5.67 12,3.81C10.41,5.67 7.86,6.92 5,6.92V8.9C6.1,8.9 7.1,8.59 8,8.06V10.05C7.1,10.58 6.1,10.9 5,10.9V12C5,14.9 6.47,17.53 9,19.13V17.15C7.07,15.8 6,13.5 6,11.1H8C8,13.41 9.86,15.3 12.17,15.3C14.48,15.3 16.34,13.41 16.34,11.1H18.33C18.33,13.5 17.25,15.8 15.32,17.15V19.13C17.85,17.53 19.32,14.9 19.32,12V11.99H12Z"/>
              </svg>
              Partnership Terms & Conditions
            </h3>
            <button class="luxury-modal-close" (click)="hideTerms()">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
              </svg>
            </button>
          </div>
          <div class="luxury-modal-content">
            <div class="luxury-modal-section">
              <h4 class="luxury-modal-section-title">
                <svg class="luxury-modal-section-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.1,7 14,7.9 14,9C14,10.1 13.1,11 12,11C10.9,11 10,10.1 10,9C10,7.9 10.9,7 12,7M18,11.18C18,13 16.97,14.5 15.5,15.46V17C15.5,17.55 15.05,18 14.5,18H9.5C8.95,18 8.5,17.55 8.5,17V15.46C7,14.5 6,13 6,11.18V9H18V11.18Z"/>
                </svg>
                Confidentiality Agreement
              </h4>
              <p>All information shared between parties during the partnership discussions shall be treated as confidential. This includes but is not limited to business strategies, financial information, and proprietary technologies.</p>
            </div>

            <div class="luxury-modal-section">
              <h4 class="luxury-modal-section-title">
                <svg class="luxury-modal-section-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,3L2,12H5V20H19V12H22L12,3M12,7.7L16,11.2V18H14V14H10V18H8V11.2L12,7.7Z"/>
                </svg>
                Intellectual Property
              </h4>
              <p>Each party retains ownership of their respective intellectual property. Any joint developments will be subject to separate agreement terms regarding ownership and usage rights.</p>
            </div>

            <div class="luxury-modal-section">
              <h4 class="luxury-modal-section-title">
                <svg class="luxury-modal-section-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,11.99H19V10.9C17.9,10.9 16.9,10.58 16,10.05V8.06C16.94,8.59 17.94,8.9 19,8.9V6.92C16.14,6.92 13.59,5.67 12,3.81C10.41,5.67 7.86,6.92 5,6.92V8.9C6.1,8.9 7.1,8.59 8,8.06V10.05C7.1,10.58 6.1,10.9 5,10.9V12C5,14.9 6.47,17.53 9,19.13V17.15C7.07,15.8 6,13.5 6,11.1H8C8,13.41 9.86,15.3 12.17,15.3C14.48,15.3 16.34,13.41 16.34,11.1H18.33C18.33,13.5 17.25,15.8 15.32,17.15V19.13C17.85,17.53 19.32,14.9 19.32,12V11.99H12Z"/>
                </svg>
                Data Protection
              </h4>
              <p>Personal data collected will be processed in accordance with GDPR and other applicable data protection regulations. Partners agree to implement appropriate technical and organizational measures to protect data.</p>
            </div>

            <div class="luxury-modal-section">
              <h4 class="luxury-modal-section-title">
                <svg class="luxury-modal-section-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.1,7 14,7.9 14,9C14,10.1 13.1,11 12,11C10.9,11 10,10.1 10,9C10,7.9 10.9,7 12,7M18,11.18C18,13 16.97,14.5 15.5,15.46V17C15.5,17.55 15.05,18 14.5,18H9.5C8.95,18 8.5,17.55 8.5,17V15.46C7,14.5 6,13 6,11.18V9H18V11.18Z"/>
                </svg>
                Termination Clause
              </h4>
              <p>Either party may terminate the partnership with 30 days written notice. Upon termination, both parties agree to return or destroy all confidential information received from the other party.</p>
            </div>

            <div class="luxury-modal-section">
              <h4 class="luxury-modal-section-title">
                <svg class="luxury-modal-section-icon" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,11.99H19V10.9C17.9,10.9 16.9,10.58 16,10.05V8.06C16.94,8.59 17.94,8.9 19,8.9V6.92C16.14,6.92 13.59,5.67 12,3.81C10.41,5.67 7.86,6.92 5,6.92V8.9C6.1,8.9 7.1,8.59 8,8.06V10.05C7.1,10.58 6.1,10.9 5,10.9V12C5,14.9 6.47,17.53 9,19.13V17.15C7.07,15.8 6,13.5 6,11.1H8C8,13.41 9.86,15.3 12.17,15.3C14.48,15.3 16.34,13.41 16.34,11.1H18.33C18.33,13.5 17.25,15.8 15.32,17.15V19.13C17.85,17.53 19.32,14.9 19.32,12V11.99H12Z"/>
                </svg>
                Governing Law
              </h4>
              <p>This agreement shall be governed by and construed in accordance with the laws of the jurisdiction where the partnership is primarily based.</p>
            </div>
          </div>
          <div class="luxury-modal-footer">
            <button class="luxury-modal-button" (click)="hideTerms()">
              <svg class="luxury-modal-button-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
              </svg>
              Close
            </button>
          </div>
        </div>
      </div>
    `,
    styles: [`
      /* Luxury Base Styles */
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

      /* Luxury Card */
      .luxury-card {
        position: relative;
        width: 100%;
        max-width: 680px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        overflow: hidden;
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      .luxury-card:hover {
        transform: translateY(-10px) scale(1.005);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
      }

      /* Luxury Header */
      .luxury-header {
        padding: 2.5rem 2.5rem 1.5rem;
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

      .luxury-subtitle {
        color: rgba(255, 255, 255, 0.7);
        font-size: 1rem;
        margin: 0;
        font-weight: 400;
      }

      /* Luxury Form */
      .luxury-form {
        padding: 0 2.5rem 2.5rem;
      }

      .luxury-form-section {
        margin-bottom: 2rem;
      }

      .luxury-section-title {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 1.2rem;
        font-weight: 500;
        color: #f5c864;
        margin: 0 0 1.5rem;
      }

      .luxury-section-icon {
        width: 24px;
        height: 24px;
      }

      /* Luxury Input Groups */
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

      .luxury-input, .luxury-textarea {
        width: 100%;
        padding: 0.85rem 1rem 0.85rem 3.5rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        color: #fff;
        font-size: 0.95rem;
        font-family: inherit;
        transition: all 0.3s ease;
      }

      .luxury-textarea {
        min-height: 120px;
        resize: vertical;
      }

      .luxury-input:focus, .luxury-textarea:focus {
        outline: none;
        border-color: rgba(245, 200, 100, 0.5);
        box-shadow: 0 0 0 2px rgba(245, 200, 100, 0.1);
        background: rgba(255, 255, 255, 0.08);
      }

      .luxury-input::placeholder, .luxury-textarea::placeholder {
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

      .luxury-input:focus ~ .luxury-input-underline {
        transform: scaleX(1);
      }

      .luxury-textarea-group {
        margin-bottom: 1.5rem;
      }

      /* Luxury Dropzone */
      .luxury-dropzone {
        border: 2px dashed rgba(245, 200, 100, 0.3);
        border-radius: 8px;
        padding: 1.5rem;
        text-align: center;
        transition: all 0.3s ease;
        margin-bottom: 1rem;
      }

      .luxury-dragover {
        background: rgba(245, 200, 100, 0.05);
        border-color: rgba(245, 200, 100, 0.6);
      }

      .luxury-dropzone-content {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .luxury-dropzone-icon {
        width: 48px;
        height: 48px;
        color: rgba(245, 200, 100, 0.7);
        margin-bottom: 1rem;
      }

      .luxury-dropzone-text {
        margin-bottom: 1.5rem;
      }

      .luxury-dropzone-title {
        color: #fff;
        font-size: 1.1rem;
        font-weight: 500;
        margin: 0 0 0.25rem;
      }

      .luxury-dropzone-subtitle {
        color: rgba(255, 255, 255, 0.6);
        font-size: 0.85rem;
        margin: 0;
      }

      .luxury-dropzone-button {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.65rem 1.5rem;
        background: rgba(245, 200, 100, 0.1);
        color: #f5c864;
        border: 1px solid rgba(245, 200, 100, 0.3);
        border-radius: 6px;
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .luxury-dropzone-button:hover {
        background: rgba(245, 200, 100, 0.2);
        border-color: rgba(245, 200, 100, 0.5);
      }

      .luxury-dropzone-button-icon {
        width: 18px;
        height: 18px;
      }

      .luxury-dropzone-preview {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 6px;
        margin-top: 1rem;
      }

      .luxury-dropzone-preview-icon {
        width: 24px;
        height: 24px;
        color: rgba(245, 200, 100, 0.7);
      }

      .luxury-dropzone-filename {
        flex: 1;
        color: #fff;
        font-size: 0.9rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .luxury-dropzone-remove {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: color 0.2s ease;
        padding: 0.25rem;
      }

      .luxury-dropzone-remove:hover {
        color: #ff6b6b;
      }

      .luxury-dropzone-remove svg {
        width: 20px;
        height: 20px;
      }

      /* Luxury Error Messages */
      .luxury-error-message {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #ff6b6b;
        font-size: 0.85rem;
        margin-top: -1rem;
        margin-bottom: 1rem;
      }

      .luxury-error-icon {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }

      /* Luxury Divider */
      .luxury-divider-line {
        margin: 2rem 0;
        text-align: center;
      }

      /* Luxury Form Footer */
      .luxury-form-footer {
        margin-top: 2rem;
      }

      .luxury-terms {
        margin-bottom: 1.5rem;
      }

      .luxury-checkbox {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        cursor: pointer;
        user-select: none;
      }

      .luxury-checkbox-checkmark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border: 1px solid rgba(245, 200, 100, 0.5);
        border-radius: 4px;
        background: rgba(255, 255, 255, 0.05);
        transition: all 0.2s ease;
      }

      .luxury-checkbox input {
        position: absolute;
        opacity: 0;
        cursor: pointer;
        height: 0;
        width: 0;
      }

      .luxury-checkbox:hover .luxury-checkbox-checkmark {
        border-color: rgba(245, 200, 100, 0.8);
      }

      .luxury-checkbox-checkmark svg {
        width: 16px;
        height: 16px;
        color: #f5c864;
        opacity: 0;
        transition: opacity 0.2s ease;
      }

      .luxury-checkbox input:checked ~ .luxury-checkbox-checkmark svg {
        opacity: 1;
      }

      .luxury-terms-text {
        color: rgba(255, 255, 255, 0.8);
        font-size: 0.9rem;
      }

      .luxury-terms-link {
        color: #f5c864;
        text-decoration: none;
        border-bottom: 1px dotted rgba(245, 200, 100, 0.5);
        transition: all 0.2s ease;
      }

      .luxury-terms-link:hover {
        color: #f5d487;
        border-bottom-color: transparent;
      }

      /* Luxury Submit Button */
      .luxury-submit-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        width: 100%;
        padding: 1rem 1.5rem;
        background: linear-gradient(135deg, rgba(245, 200, 100, 0.9), rgba(245, 180, 80, 0.9));
        color: #1a1a2e;
        font-size: 1rem;
        font-weight: 600;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 4px 15px rgba(245, 200, 100, 0.3);
      }

      .luxury-submit-button:hover {
        background: linear-gradient(135deg, rgba(245, 200, 100, 1), rgba(245, 180, 80, 1));
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(245, 200, 100, 0.4);
      }

      .luxury-submit-button:active {
        transform: translateY(0);
      }

      .luxury-submit-icon {
        width: 20px;
        height: 20px;
      }

      /* Luxury Modal */
      .luxury-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        backdrop-filter: blur(8px);
      }

      .luxury-modal {
        width: 100%;
        max-width: 700px;
        max-height: 90vh;
        overflow-y: auto;
        background: rgba(10, 25, 47, 0.95);
        border-radius: 16px;
        border: 1px solid rgba(245, 200, 100, 0.2);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
        animation: luxuryModalFadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      @keyframes luxuryModalFadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .luxury-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem 2rem;
        border-bottom: 1px solid rgba(245, 200, 100, 0.1);
      }

      .luxury-modal-title {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 1.5rem;
        font-weight: 500;
        color: #f5c864;
        margin: 0;
      }

      .luxury-modal-title-icon {
        width: 28px;
        height: 28px;
      }

      .luxury-modal-close {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        cursor: pointer;
        padding: 0.5rem;
        transition: color 0.2s ease;
      }

      .luxury-modal-close:hover {
        color: #f5c864;
      }

      .luxury-modal-close svg {
        width: 24px;
        height: 24px;
      }

      .luxury-modal-content {
        padding: 2rem;
      }

      .luxury-modal-section {
        margin-bottom: 2rem;
      }

      .luxury-modal-section:last-child {
        margin-bottom: 0;
      }

      .luxury-modal-section-title {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 1.1rem;
        font-weight: 500;
        color: #f5c864;
        margin: 0 0 1rem;
      }

      .luxury-modal-section-icon {
        width: 20px;
        height: 20px;
      }

      .luxury-modal-content p {
        color: rgba(255, 255, 255, 0.8);
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0 0 1rem;
      }

      .luxury-modal-content ul {
        color: rgba(255, 255, 255, 0.8);
        font-size: 0.95rem;
        line-height: 1.6;
        padding-left: 1.5rem;
        margin: 0 0 1rem;
      }

      .luxury-modal-footer {
        padding: 1.5rem 2rem;
        border-top: 1px solid rgba(245, 200, 100, 0.1);
        text-align: right;
      }

      .luxury-modal-button {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.65rem 1.5rem;
        background: rgba(245, 200, 100, 0.1);
        color: #f5c864;
        border: 1px solid rgba(245, 200, 100, 0.3);
        border-radius: 6px;
        font-size: 0.95rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .luxury-modal-button:hover {
        background: rgba(245, 200, 100, 0.2);
        border-color: rgba(245, 200, 100, 0.5);
      }

      .luxury-modal-button-icon {
        width: 18px;
        height: 18px;
      }

      /* Responsive Adjustments */
      @media (max-width: 768px) {
        .luxury-container {
          padding: 1rem;
        }
        
        .luxury-card {
          max-width: 100%;
        }
        
        .luxury-header, .luxury-form {
          padding: 1.5rem;
        }
        
        .luxury-title {
          font-size: 1.5rem;
        }
        
        .luxury-modal {
          max-width: 95%;
        }
        
        .luxury-modal-header, .luxury-modal-content, .luxury-modal-footer {
          padding: 1.25rem;
        }
      }
    `]
  })
  export class PartnershipComponent {
    newPartenaire = {
      name: '',
      contactInfo: '',
      gmail: '',
      typeDeService: '',
      description: '',
      photo: null as File | null,
      status: 'pending',
      msgDate: '',
      msgSigne: ''
    };

    fileName: string = '';
    isDragOver: boolean = false;
    isTermsVisible: boolean = false;
    termsAccepted: boolean = false;

    constructor(
      private partenaireService: PartenaireService,
      private router: Router,
    ) {}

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
        alert('Please select a valid image file (PNG, JPG)');
        this.newPartenaire.photo = null;
        this.fileName = '';
      }
    }

    removeFile() {
      this.newPartenaire.photo = null;
      this.fileName = '';
    }

    showTerms() {
      this.isTermsVisible = true;
    }

    hideTerms() {
      this.isTermsVisible = false;
    }

    addPartenaire() {
      if (this.newPartenaire.name && this.newPartenaire.contactInfo && this.newPartenaire.gmail && 
          this.newPartenaire.typeDeService && this.newPartenaire.description && 
          this.newPartenaire.photo && this.newPartenaire.msgDate && this.termsAccepted) {
        
        const formData = new FormData();
        formData.append('name', this.newPartenaire.name);
        formData.append('contactInfo', this.newPartenaire.contactInfo);
        formData.append('gmail', this.newPartenaire.gmail);
        formData.append('typeDeService', this.newPartenaire.typeDeService);
        formData.append('description', this.newPartenaire.description);
        
        // Make sure the file is appended correctly
        if (this.newPartenaire.photo) {
          formData.append('photo', this.newPartenaire.photo, this.newPartenaire.photo.name);
        }
        
        formData.append('status', this.newPartenaire.status);
        formData.append('msgDate', this.newPartenaire.msgDate);
        formData.append('msgSigne', this.newPartenaire.msgSigne || '');
    
        // For debugging - view FormData contents
        formData.forEach((value, key) => {
          console.log(key, value);
        });
    
        this.partenaireService.addPartenaire(formData).subscribe({
          next: (response) => {
            console.log('Success:', response);
            alert('Partnership request submitted successfully!');
            this.resetForm();
            this.router.navigate(['/dashboard']);
          },
          error: (err) => {
            console.error('Error:', err);
            alert(`Error: ${err.status} - ${err.statusText}`);
          }
        });
      } else {
        alert('Please fill out all required fields and accept the terms.');
      }
    }
    
    // Helper method to reset the form
    resetForm() {
      this.newPartenaire = {
        name: '',
        contactInfo: '',
        gmail: '',
        typeDeService: '',
        description: '',
        photo: null,
        status: 'pending',
        msgDate: '',
        msgSigne: ''
      };
      this.fileName = '';
      this.termsAccepted = false;
    }
  }