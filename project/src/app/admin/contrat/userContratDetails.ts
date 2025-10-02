import { AfterViewInit, Component, ElementRef, ViewChild, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ContratService } from './contrat.service';
import SignaturePad from 'signature_pad';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FormsModule } from '@angular/forms';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-user-contrat-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="luxury-contract-container" *ngIf="contrat" id="contract-content">
      <!-- Luxury Contract Header -->
      <div class="luxury-contract-header">
        <div class="luxury-header-decoration">
          <svg viewBox="0 0 100 10" class="luxury-divider">
            <path d="M0,5 Q25,10 50,5 T100,5" fill="none" stroke="rgba(212, 175, 55, 0.5)" stroke-width="2"/>
          </svg>
        </div>
        <div class="luxury-logo-container">
          <img src="https://www.maghrebia.com.tn/images/logo.png" alt="Maghrebia Insurance Logo" class="luxury-logo" />
        </div>
        <h1 class="luxury-contract-title">
          <svg class="luxury-title-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
          </svg>
          Insurance Contract No. {{ contrat.numContrat }}
        </h1>
        <p class="luxury-contract-subtitle">Maghrebia Insurance - Excellence in Protection</p>
      </div>

      <!-- Contract Information Section -->
      <div class="luxury-section">
        <div class="luxury-section-header">
          <svg class="luxury-section-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M19,19H5V8H19M16,1V3H8V1H6V3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3H18V1M17,12H12V17H17V12Z"/>
          </svg>
          <h2 class="luxury-section-title">Contract Details</h2>
        </div>
        
        <div class="luxury-details-grid">
          <div class="luxury-detail-item">
            <div class="luxury-detail-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/>
              </svg>
            </div>
            <div class="luxury-detail-content">
              <h3 class="luxury-detail-label">Start Date</h3>
              <p class="luxury-detail-value">{{ contrat.startDate }}</p>
            </div>
          </div>
          
          <div class="luxury-detail-item">
            <div class="luxury-detail-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM9 14H7v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/>
              </svg>
            </div>
            <div class="luxury-detail-content">
              <h3 class="luxury-detail-label">End Date</h3>
              <p class="luxury-detail-value">{{ contrat.endDate }}</p>
            </div>
          </div>
          
          <div class="luxury-detail-item">
            <div class="luxury-detail-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
            </div>
            <div class="luxury-detail-content">
              <h3 class="luxury-detail-label">Duration</h3>
              <p class="luxury-detail-value">{{ contratDuration }}</p>
            </div>
          </div>
          
          <div class="luxury-detail-item">
            <div class="luxury-detail-icon">
              <svg viewBox="0 0 24 24">
                <path fill="currentColor" d="M15 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 16l-5-2.14L5 19V5h10v14z"/>
              </svg>
            </div>
            <div class="luxury-detail-content">
              <h3 class="luxury-detail-label">Partner</h3>
              <p class="luxury-detail-value">{{ contrat.partenaire?.name || 'Unknown' }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Terms and Conditions Section -->
      <div class="luxury-section">
        <div class="luxury-section-header">
          <svg class="luxury-section-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,11.99H19V10.9C17.9,10.9 16.9,10.58 16,10.05V8.06C16.94,8.59 17.94,8.9 19,8.9V6.92C16.14,6.92 13.59,5.67 12,3.81C10.41,5.67 7.86,6.92 5,6.92V8.9C6.1,8.9 7.1,8.59 8,8.06V10.05C7.1,10.58 6.1,10.9 5,10.9V12C5,14.9 6.47,17.53 9,19.13V17.15C7.07,15.8 6,13.5 6,11.1H8C8,13.41 9.86,15.3 12.17,15.3C14.48,15.3 16.34,13.41 16.34,11.1H18.33C18.33,13.5 17.25,15.8 15.32,17.15V19.13C17.85,17.53 19.32,14.9 19.32,12V11.99H12Z"/>
          </svg>
          <h2 class="luxury-section-title">Terms & Conditions</h2>
        </div>
        
        <div class="luxury-section-content">
          <p class="luxury-section-text">
            This contract adheres to the legal framework of the issuing jurisdiction. By entering into this agreement, the subscriber commits to:
          </p>
          
          <ul class="luxury-terms-list">
            <li class="luxury-term-item">
              <svg class="luxury-term-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Timely payment of insurance premiums as stipulated</span>
            </li>
            <li class="luxury-term-item">
              <svg class="luxury-term-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Notification of the insurer within 48 hours of any claim</span>
            </li>
            <li class="luxury-term-item">
              <svg class="luxury-term-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Accuracy in all declarations, under penalty of contract nullification</span>
            </li>
            <li class="luxury-term-item">
              <svg class="luxury-term-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Termination rights with a 30-day prior notice</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Legal Provisions Section -->
      <div class="luxury-section">
        <div class="luxury-section-header">
          <svg class="luxury-section-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,11.99H19V10.9C17.9,10.9 16.9,10.58 16,10.05V8.06C16.94,8.59 17.94,8.9 19,8.9V6.92C16.14,6.92 13.59,5.67 12,3.81C10.41,5.67 7.86,6.92 5,6.92V8.9C6.1,8.9 7.1,8.59 8,8.06V10.05C7.1,10.58 6.1,10.9 5,10.9V12C5,14.9 6.47,17.53 9,19.13V17.15C7.07,15.8 6,13.5 6,11.1H8C8,13.41 9.86,15.3 12.17,15.3C14.48,15.3 16.34,13.41 16.34,11.1H18.33C18.33,13.5 17.25,15.8 15.32,17.15V19.13C17.85,17.53 19.32,14.9 19.32,12V11.99H12Z"/>
          </svg>
          <h2 class="luxury-section-title">Legal Provisions</h2>
        </div>
        
        <div class="luxury-section-content">
          <p class="luxury-section-text">
            Governed by the Insurance Code, all claims must be formally submitted to the insurer's headquarters.
          </p>
          <p class="luxury-section-text">
            Disputes shall be resolved in the courts of the contract's subscription jurisdiction.
          </p>
          
          <!-- Signature Section -->
          <div class="luxury-signature-section">
            <div class="luxury-signature-wrapper">
              <div class="luxury-signature-container">
                <img *ngIf="contrat.signature" [src]="contrat.signature" alt="Signature" class="luxury-signature-image" (load)="onSignatureLoad()" />
                <div class="luxury-signature-line"></div>
                <div class="luxury-signature-details">
                  <p class="luxury-signature-place">Executed in: Tunis - Ariana Soghra</p>
                  <p class="luxury-signature-label">Partner's Signature</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Decorative Elements -->
      <div class="luxury-decorative-elements">
        <div class="luxury-decorative-element"></div>
        <div class="luxury-decorative-element"></div>
        <div class="luxury-decorative-element"></div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="luxury-action-buttons">
      <button (click)="goBack()" class="luxury-button luxury-back-button">
        <svg class="luxury-button-icon" viewBox="0 0 24 24">
          <path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
        </svg>
        Back to Contracts
      </button>
      
      <button (click)="downloadPDF()" class="luxury-button luxury-pdf-button">
        <svg class="luxury-button-icon" viewBox="0 0 24 24">
          <path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
        </svg>
        Download PDF
      </button>
      
      <button (click)="showWarningModal()" class="luxury-button luxury-sign-button" [disabled]="contrat?.signature">
        <svg class="luxury-button-icon" viewBox="0 0 24 24">
          <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
        </svg>
        Sign Contract
      </button>
    </div>

    <!-- Warning Modal -->
    <div class="luxury-modal-overlay" *ngIf="showWarning">
      <div class="luxury-modal">
        <div class="luxury-modal-header">
          <svg class="luxury-modal-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <h3 class="luxury-modal-title">Signature Conditions</h3>
        </div>
        
        <div class="luxury-modal-content">
          <p class="luxury-modal-text">You can only sign this contract <strong>once</strong>. Please read the following conditions carefully:</p>
          
          <ul class="luxury-modal-list">
            <li class="luxury-modal-list-item">
              <svg class="luxury-modal-list-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>The signature is legally binding</span>
            </li>
            <li class="luxury-modal-list-item">
              <svg class="luxury-modal-list-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Cannot be modified after submission</span>
            </li>
            <li class="luxury-modal-list-item">
              <svg class="luxury-modal-list-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Requires your full consent</span>
            </li>
            <li class="luxury-modal-list-item">
              <svg class="luxury-modal-list-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
              </svg>
              <span>Will be encrypted and stored securely</span>
            </li>
          </ul>
          
          <div class="luxury-modal-checkbox">
            <label class="luxury-checkbox-label">
              <input type="checkbox" [(ngModel)]="isAgreementChecked" class="luxury-checkbox-input" />
              <span class="luxury-checkbox-custom">
                <svg class="luxury-checkbox-checkmark" viewBox="0 0 24 24" *ngIf="isAgreementChecked">
                  <path fill="currentColor" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/>
                </svg>
              </span>
              <span class="luxury-checkbox-text">I have read and agree to the terms above</span>
            </label>
          </div>
        </div>
        
        <div class="luxury-modal-footer">
          <button (click)="showWarning = false" class="luxury-modal-button luxury-modal-cancel">
            Cancel
          </button>
          <button (click)="proceedToSignature()" class="luxury-modal-button luxury-modal-confirm" [disabled]="!isAgreementChecked">
            I Understand
          </button>
        </div>
      </div>
    </div>

    <!-- Signature Modal -->
    <div class="luxury-signature-modal-overlay" *ngIf="showSignatureModal">
      <div class="luxury-signature-modal">
        <div class="luxury-signature-modal-header">
          <svg class="luxury-signature-modal-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
          <h3 class="luxury-signature-modal-title">Sign Your Contract</h3>
          <p class="luxury-signature-modal-subtitle">Please sign in the box below</p>
        </div>
        
        <div class="luxury-signature-pad-container">
          <canvas #signaturePadCanvas width="700" height="250" class="luxury-signature-canvas"></canvas>
          <div class="luxury-signature-pad-overlay">
            <svg class="luxury-signature-pen-icon" viewBox="0 0 24 24">
              <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
            </svg>
          </div>
        </div>
        
        <div class="luxury-signature-modal-actions">
          <button (click)="clearSignature()" class="luxury-signature-action-button luxury-signature-clear">
            Clear
          </button>
          <button (click)="saveSignature()" class="luxury-signature-action-button luxury-signature-save">
            Save Signature
          </button>
          <button (click)="showSignatureModal = false" class="luxury-signature-action-button luxury-signature-cancel">
            Cancel
          </button>
        </div>
        
        <p *ngIf="successMessage" class="luxury-signature-success-message">
          <svg class="luxury-signature-success-icon" viewBox="0 0 24 24">
            <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z"/>
          </svg>
          {{ successMessage }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    /* Base Styles */
    :host {
      display: block;
      font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
      color: #333;
    }

    /* Luxury Contract Container */
    .luxury-contract-container {
      max-width: 900px;
      margin: 40px auto;
      padding: 50px;
      background: linear-gradient(135deg, #f9f9f9 0%, #ffffff 100%);
      border: 1px solid rgba(212, 175, 55, 0.3);
      border-radius: 16px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
      position: relative;
      overflow: hidden;
    }

    /* Luxury Contract Header */
    .luxury-contract-header {
      text-align: center;
      margin-bottom: 40px;
      position: relative;
      padding-bottom: 30px;
    }

    .luxury-header-decoration {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
    }

    .luxury-logo-container {
      margin-bottom: 25px;
    }

    .luxury-logo {
      width: 180px;
      height: auto;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    }

    .luxury-contract-title {
      color: #1a2b49;
      font-size: 32px;
      font-weight: 700;
      margin: 20px 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .luxury-title-icon {
      width: 32px;
      height: 32px;
      color: #d4af37;
    }

    .luxury-contract-subtitle {
      color: #6b7280;
      font-size: 18px;
      font-style: italic;
      letter-spacing: 0.5px;
      margin: 0;
    }

    /* Luxury Sections */
    .luxury-section {
      background: #ffffff;
      border-radius: 12px;
      border: 1px solid rgba(212, 175, 55, 0.2);
      margin-bottom: 30px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      overflow: hidden;
      position: relative;
    }

    .luxury-section-header {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 20px 25px;
      background: linear-gradient(135deg, rgba(26, 43, 73, 0.03), rgba(212, 175, 55, 0.03));
      border-bottom: 1px solid rgba(212, 175, 55, 0.1);
    }

    .luxury-section-icon {
      width: 24px;
      height: 24px;
      color: #d4af37;
    }

    .luxury-section-title {
      color: #1a2b49;
      font-size: 22px;
      font-weight: 600;
      margin: 0;
    }

    .luxury-section-content {
      padding: 25px;
    }

    .luxury-section-text {
      color: #2b2b2b;
      font-size: 16px;
      line-height: 1.8;
      margin: 0 0 20px;
    }

    /* Details Grid */
    .luxury-details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      padding: 0 15px;
    }

    .luxury-detail-item {
      display: flex;
      gap: 15px;
      padding: 15px;
      background: rgba(212, 175, 55, 0.05);
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .luxury-detail-item:hover {
      background: rgba(212, 175, 55, 0.1);
      transform: translateY(-2px);
    }

    .luxury-detail-icon {
      width: 24px;
      height: 24px;
      color: #d4af37;
      flex-shrink: 0;
      margin-top: 3px;
    }

    .luxury-detail-content {
      flex: 1;
    }

    .luxury-detail-label {
      color: #6b7280;
      font-size: 14px;
      font-weight: 500;
      margin: 0 0 5px;
    }

    .luxury-detail-value {
      color: #1a2b49;
      font-size: 16px;
      font-weight: 600;
      margin: 0;
    }

    /* Terms List */
    .luxury-terms-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .luxury-term-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid rgba(212, 175, 55, 0.1);
    }

    .luxury-term-item:last-child {
      border-bottom: none;
    }

    .luxury-term-icon {
      width: 18px;
      height: 18px;
      color: #d4af37;
      flex-shrink: 0;
      margin-top: 3px;
    }

    /* Signature Section */
    .luxury-signature-section {
      margin-top: 40px;
    }

    .luxury-signature-wrapper {
      display: flex;
      justify-content: flex-end;
    }

    .luxury-signature-container {
      width: 300px;
    }

    .luxury-signature-image {
      width: 100%;
      height: auto;
      display: block;
      margin-bottom: 10px;
      border: 1px solid rgba(212, 175, 55, 0.2);
      border-radius: 4px;
    }

    .luxury-signature-line {
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, rgba(212, 175, 55, 0.2), #d4af37, rgba(212, 175, 55, 0.2));
      margin-bottom: 10px;
    }

    .luxury-signature-details {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .luxury-signature-place {
      color: #6b7280;
      font-size: 14px;
      margin: 0;
    }

    .luxury-signature-label {
      color: #1a2b49;
      font-size: 14px;
      font-weight: 600;
      font-style: italic;
      margin: 0;
    }

    /* Decorative Elements */
    .luxury-decorative-elements {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
      z-index: -1;
      overflow: hidden;
    }

    .luxury-decorative-element {
      position: absolute;
      border-radius: 50%;
      background: rgba(212, 175, 55, 0.05);
    }

    .luxury-decorative-element:nth-child(1) {
      width: 200px;
      height: 200px;
      top: -50px;
      left: -50px;
    }

    .luxury-decorative-element:nth-child(2) {
      width: 150px;
      height: 150px;
      bottom: -30px;
      right: -30px;
    }

    .luxury-decorative-element:nth-child(3) {
      width: 100px;
      height: 100px;
      top: 30%;
      right: 10%;
    }

    /* Action Buttons */
    .luxury-action-buttons {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 40px;
      flex-wrap: wrap;
    }

    .luxury-button {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 25px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .luxury-button-icon {
      width: 20px;
      height: 20px;
    }

    .luxury-back-button {
      background: #1a2b49;
      color: white;
    }

    .luxury-back-button:hover {
      background: #2c3e5a;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(26, 43, 73, 0.2);
    }

    .luxury-pdf-button {
      background: #d4af37;
      color: white;
    }

    .luxury-pdf-button:hover {
      background: #e0bc4d;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(212, 175, 55, 0.3);
    }

    .luxury-sign-button {
      background: #28a745;
      color: white;
    }

    .luxury-sign-button:hover:not(:disabled) {
      background: #34c759;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(40, 167, 69, 0.3);
    }

    .luxury-sign-button:disabled {
      background: #6c757d;
      cursor: not-allowed;
      opacity: 0.7;
    }

    /* Warning Modal */
    .luxury-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      backdrop-filter: blur(5px);
    }

    .luxury-modal {
      background: white;
      border-radius: 16px;
      width: 500px;
      max-width: 90%;
      overflow: hidden;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
      animation: modalFadeIn 0.3s ease-out;
    }

    @keyframes modalFadeIn {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .luxury-modal-header {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 20px;
      background: linear-gradient(135deg, #1a2b49, #2c3e5a);
    }

    .luxury-modal-icon {
      width: 28px;
      height: 28px;
      color: #d4af37;
    }

    .luxury-modal-title {
      color: white;
      font-size: 20px;
      font-weight: 600;
      margin: 0;
    }

    .luxury-modal-content {
      padding: 25px;
    }

    .luxury-modal-text {
      color: #2b2b2b;
      font-size: 16px;
      line-height: 1.6;
      margin: 0 0 20px;
    }

    .luxury-modal-list {
      list-style: none;
      padding: 0;
      margin: 0 0 25px;
    }

    .luxury-modal-list-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 0;
    }

    .luxury-modal-list-icon {
      width: 18px;
      height: 18px;
      color: #d4af37;
      flex-shrink: 0;
      margin-top: 3px;
    }

    .luxury-modal-checkbox {
      margin: 20px 0;
    }

    .luxury-checkbox-label {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      user-select: none;
    }

    .luxury-checkbox-input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
    }

    .luxury-checkbox-custom {
      width: 20px;
      height: 20px;
      border: 2px solid #d4af37;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .luxury-checkbox-checkmark {
      width: 14px;
      height: 14px;
      color: #d4af37;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .luxury-checkbox-input:checked ~ .luxury-checkbox-custom .luxury-checkbox-checkmark {
      opacity: 1;
    }

    .luxury-checkbox-text {
      color: #2b2b2b;
      font-size: 15px;
    }

    .luxury-modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 15px;
      padding: 15px 20px;
      background: #f8f9fa;
      border-top: 1px solid #e9ecef;
    }

    .luxury-modal-button {
      padding: 10px 20px;
      font-size: 14px;
      font-weight: 600;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .luxury-modal-cancel {
      background: #6c757d;
      color: white;
    }

    .luxury-modal-cancel:hover {
      background: #5a6268;
    }

    .luxury-modal-confirm {
      background: #d4af37;
      color: white;
    }

    .luxury-modal-confirm:hover:not(:disabled) {
      background: #c9a42d;
    }

    .luxury-modal-confirm:disabled {
      background: #adb5bd;
      cursor: not-allowed;
    }

    /* Signature Modal */
    .luxury-signature-modal-overlay {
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

    .luxury-signature-modal {
      background: white;
      border-radius: 16px;
      width: 700px;
      max-width: 90%;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
      animation: signatureModalFadeIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    @keyframes signatureModalFadeIn {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    .luxury-signature-modal-header {
      padding: 20px;
      text-align: center;
      background: linear-gradient(135deg, #1a2b49, #2c3e5a);
      color: white;
    }

    .luxury-signature-modal-icon {
      width: 32px;
      height: 32px;
      color: #d4af37;
      margin-bottom: 10px;
    }

    .luxury-signature-modal-title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 5px;
    }

    .luxury-signature-modal-subtitle {
      font-size: 16px;
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }

    .luxury-signature-pad-container {
      position: relative;
      margin: 20px;
      background: #f8f9fa;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.05);
    }

    .luxury-signature-canvas {
      width: 100%;
      height: 250px;
      display: block;
      background: white;
    }

    .luxury-signature-pad-overlay {
      position: absolute;
      top: 10px;
      right: 10px;
      opacity: 0.2;
      transition: opacity 0.3s ease;
    }

    .luxury-signature-pad-container:hover .luxury-signature-pad-overlay {
      opacity: 0.4;
    }

    .luxury-signature-pen-icon {
      width: 40px;
      height: 40px;
      color: #d4af37;
    }

    .luxury-signature-modal-actions {
      display: flex;
      justify-content: center;
      gap: 15px;
      padding: 20px;
      flex-wrap: wrap;
    }

    .luxury-signature-action-button {
      padding: 12px 25px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .luxury-signature-clear {
      background: #dc3545;
      color: white;
    }

    .luxury-signature-clear:hover {
      background: #c82333;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(220, 53, 69, 0.2);
    }

    .luxury-signature-save {
      background: #28a745;
      color: white;
    }

    .luxury-signature-save:hover {
      background: #218838;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(40, 167, 69, 0.2);
    }

    .luxury-signature-cancel {
      background: #6c757d;
      color: white;
    }

    .luxury-signature-cancel:hover {
      background: #5a6268;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(108, 117, 125, 0.2);
    }

    .luxury-signature-success-message {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      color: #28a745;
      font-size: 16px;
      font-weight: 500;
      padding: 0 20px 20px;
      margin: 0;
    }

    .luxury-signature-success-icon {
      width: 20px;
      height: 20px;
    }

    /* Responsive Adjustments */
    @media (max-width: 768px) {
      .luxury-contract-container {
        padding: 30px;
      }

      .luxury-contract-title {
        font-size: 26px;
      }

      .luxury-details-grid {
        grid-template-columns: 1fr;
      }

      .luxury-action-buttons {
        flex-direction: column;
        align-items: center;
      }

      .luxury-button {
        width: 100%;
        justify-content: center;
      }

      .luxury-signature-modal {
        width: 90%;
      }
    }

    @media (max-width: 480px) {
      .luxury-contract-container {
        padding: 20px;
      }

      .luxury-contract-title {
        font-size: 22px;
      }

      .luxury-section-header {
        padding: 15px;
      }

      .luxury-section-title {
        font-size: 18px;
      }

      .luxury-section-content {
        padding: 15px;
      }
    }
  `]
})
export class UserContratDetailsComponent implements AfterViewInit {
  @ViewChild('signaturePadCanvas', { static: false }) signaturePadCanvas!: ElementRef<HTMLCanvasElement>;
  private signaturePad!: SignaturePad;
  contrat: any;
  contratDuration: string = '';
  showSignatureModal: boolean = false;
  showWarning: boolean = false;
  signatureData: string | null = null;
  successMessage: string | null = null;
  isSignatureLoaded: boolean = false;
  isAgreementChecked: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contratService: ContratService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const contratId = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(contratId)) {
      console.error('Invalid contract ID');
      return;
    }
    this.fetchContratDetails(contratId);
  }

  ngAfterViewInit() {
    if (this.showSignatureModal && this.signaturePadCanvas) {
      this.initializeSignaturePad();
    }
  }

  fetchContratDetails(contratId: number) {
    this.contratService.getContratById(contratId).subscribe((data) => {
      if (!data) {
        console.error("Contract not found for ID:", contratId);
        return;
      }
      this.contrat = data;
      if (this.contrat.signature) {
        const encryptionKey = localStorage.getItem('signatureKey');
        if (encryptionKey) {
          try {
            const decryptedBytes = CryptoJS.AES.decrypt(this.contrat.signature, encryptionKey);
            const decryptedSignature = decryptedBytes.toString(CryptoJS.enc.Utf8);
            if (decryptedSignature) {
              this.contrat.signature = decryptedSignature;
            } else {
              console.error('Signature decryption failed: invalid data');
            }
          } catch (error) {
            console.error('Error decrypting signature:', error);
          }
        } else {
          console.error('Encryption key not found in localStorage');
        }
      }
      this.calculateContratDuration();
    });
  }

  calculateContratDuration() {
    if (this.contrat.startDate && this.contrat.endDate) {
      const startDate = new Date(this.contrat.startDate);
      const endDate = new Date(this.contrat.endDate);

      const diffInMs = endDate.getTime() - startDate.getTime();
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

      if (diffInDays >= 365) {
        const years = Math.floor(diffInDays / 365);
        this.contratDuration = `${years} year${years > 1 ? 's' : ''}`;
      } else if (diffInDays >= 30) {
        const months = Math.floor(diffInDays / 30);
        this.contratDuration = `${months} month${months > 1 ? 's' : ''}`;
      } else {
        this.contratDuration = `${diffInDays} day${diffInDays > 1 ? 's' : ''}`;
      }
    } else {
      this.contratDuration = 'Not specified';
    }
  }

  goBack() {
    this.router.navigate(['/allContratsUser']);
  }

  async downloadPDF() {
    if (!this.contrat) {
      console.error('Contract is not defined');
      return;
    }

    this.cdr.detectChanges();
    await new Promise(resolve => setTimeout(resolve, 500));

    const element = document.getElementById('contract-content');
    if (!element) {
      console.error('Element not found: contract-content');
      return;
    }

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: true,
        scrollX: 0,
        scrollY: -window.scrollY,
        width: element.scrollWidth,
        height: element.scrollHeight,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      const pdfWidth = 210;
      const pdfHeight = 297;
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const scaledWidth = imgWidth * ratio;
      const scaledHeight = imgHeight * ratio;

      const xOffset = (pdfWidth - scaledWidth) / 2;
      const yOffset = (pdfHeight - scaledHeight) / 2;

      pdf.addImage(imgData, 'PNG', xOffset, yOffset, scaledWidth, scaledHeight);
      pdf.save(`contract-${this.contrat.numContrat}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  }

  initializeSignaturePad() {
    const canvas = this.signaturePadCanvas.nativeElement;
    this.signaturePad = new SignaturePad(canvas, {
      minWidth: 1,
      maxWidth: 3,
      penColor: '#1a1a1a',
      backgroundColor: 'rgba(0,0,0,0)',
      throttle: 10,
    });
  }

  showWarningModal() {
    this.showWarning = true;
    this.isAgreementChecked = false;
  }

  proceedToSignature() {
    if (this.isAgreementChecked) {
      this.showWarning = false;
      this.showModal();
    }
  }

  showModal() {
    this.showSignatureModal = true;
    setTimeout(() => this.initializeSignaturePad(), 0);
  }

  clearSignature() {
    if (this.signaturePad) {
      this.signaturePad.clear();
      this.signatureData = null;
      this.successMessage = null;
    }
  }

  saveSignature() {
    if (this.signaturePad) {
      if (!this.signaturePad.isEmpty()) {
        this.signatureData = this.signaturePad.toDataURL();
        let encryptionKey: string = localStorage.getItem('signatureKey') || CryptoJS.lib.WordArray.random(32).toString();
        localStorage.setItem('signatureKey', encryptionKey);
        const encryptedSignature = CryptoJS.AES.encrypt(this.signatureData, encryptionKey).toString();

        this.contratService.signContrat(this.contrat.idContrat, encryptedSignature).subscribe(
          (response) => {
            this.contrat.signature = this.signatureData;
            this.successMessage = 'Signature successfully saved!';
            this.cdr.detectChanges();
            setTimeout(() => {
              this.showSignatureModal = false;
              this.successMessage = null;
            }, 2000);
          },
          (error) => {
            console.error('Error saving signature:', error);
            this.successMessage = 'An error occurred. Please try again.';
          }
        );
      } else {
        this.successMessage = 'Please draw your signature before saving.';
      }
    }
  }

  onSignatureLoad() {
    this.isSignatureLoaded = true;
  }
}