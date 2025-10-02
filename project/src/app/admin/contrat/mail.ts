import { Component } from '@angular/core';
import { MailService } from './mail.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mail',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container">
      <!-- Header Section -->
      <header class="header">
        <h1>Renouvellement de Contrat - Maghrebia Assurance</h1>
        <p>Votre partenaire de confiance pour une protection durable</p>
      </header>

      <!-- Form Section -->
      <form (submit)="sendEmail()" class="email-form">
        <div class="form-group">
          <label for="to">Destinataire :</label>
          <input id="to" type="email" [(ngModel)]="to" name="to" required placeholder="exemple@email.com">
        </div>

        <div class="form-group">
          <label for="subject">Sujet :</label>
          <input id="subject" type="text" [(ngModel)]="subject" name="subject" required placeholder="Renouvellement de votre contrat">
        </div>

        <div class="form-group">
          <label for="body">Message :</label>
          <textarea id="body" [(ngModel)]="body" name="body" required placeholder="Votre message ici..."></textarea>
        </div>

        <button type="submit" class="submit-btn">Envoyer le Courriel</button>
      </form>

      <!-- Message Feedback -->
      <div *ngIf="message" class="message-box">
        <p>{{ message }}</p>
      </div>

      <!-- Footer with Insurance Imagery -->
      <footer class="footer">
        <div class="image-gallery">
          <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Insurance Protection">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Secure Future">
        </div>
        <p>Maghrebia Assurance - Votre avenir, notre priorité</p>
      </footer>
    </div>

    <style>
      .container {
        font-family: 'Segoe UI', Arial, sans-serif;
        max-width: 700px;
        margin: 40px auto;
        background: linear-gradient(135deg, #ffffff, #e6f0fa);
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
      }

      .header {
        text-align: center;
        padding-bottom: 20px;
        border-bottom: 2px solid #0078d4;
      }

      .header h1 {
        color: #003087;
        font-size: 28px;
        margin: 0;
      }

      .header p {
        color: #666;
        font-size: 16px;
        margin: 5px 0 0;
      }

      .email-form {
        margin: 20px 0;
      }

      .form-group {
        margin-bottom: 20px;
      }

      .form-group label {
        display: block;
        font-size: 16px;
        color: #003087;
        margin-bottom: 8px;
        font-weight: 600;
      }

      .form-group input,
      .form-group textarea {
        width: 100%;
        padding: 12px;
        font-size: 16px;
        border: 1px solid #ccc;
        border-radius: 6px;
        box-sizing: border-box;
        transition: border-color 0.3s ease;
      }

      .form-group input:focus,
      .form-group textarea:focus {
        border-color: #0078d4;
        outline: none;
      }

      .form-group textarea {
        height: 120px;
        resize: vertical;
      }

      .submit-btn {
        width: 100%;
        padding: 14px;
        background-color: #0078d4;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 16px;
        cursor: pointer;
        transition: background-color 0.3s ease;
      }

      .submit-btn:hover {
        background-color: #005bb5;
      }

      .message-box {
        text-align: center;
        margin: 20px 0;
        padding: 10px;
        background-color: #d4edda;
        color: #155724;
        border-radius: 6px;
      }

      .footer {
        text-align: center;
        padding-top: 20px;
        border-top: 1px solid #e0e0e0;
      }

      .image-gallery {
        display: flex;
        justify-content: center;
        gap: 15px;
        margin-bottom: 15px;
      }

      .image-gallery img {
        width: 120px;
        height: 80px;
        object-fit: cover;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .footer p {
        color: #003087;
        font-size: 14px;
        font-style: italic;
      }
    </style>
  `,
})
export class MailComponent {
  to: string = '';
  subject: string = 'Renouvellement de Votre Contrat - Maghrebia Assurance';
  body: string = 'Cher(e) client(e),\n\nNous vous invitons à renouveler votre contrat d’assurance avec Maghrebia Assurance. Votre tranquillité d’esprit est notre priorité. Merci de nous contacter pour plus de détails.\n\nCordialement,\nL’équipe Maghrebia Assurance';
  message: string = '';

  constructor(private mailService: MailService) {}

  sendEmail() {
    if (!this.to || !this.subject || !this.body) {
      this.message = "Tous les champs sont obligatoires.";
      return;
    }

    // Professional HTML email content with insurance branding
    const emailContent = `
      <html>
      <body style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9f9f9; padding: 20px;">
        <div style="background: linear-gradient(135deg, #003087, #0078d4); padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
          <h2 style="color: white; margin: 0; font-size: 24px;">${this.subject}</h2>
        </div>
        <div style="background: white; padding: 20px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
          <p style="font-size: 16px; color: #333; line-height: 1.5;">${this.body.replace(/\n/g, '<br>')}</p>
          <div style="text-align: center; margin-top: 20px;">
            <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Insurance" style="max-width: 100%; height: auto; border-radius: 8px;">
          </div>
          <p style="font-size: 14px; color: #666; text-align: center; margin-top: 20px;">Maghrebia Assurance - Votre avenir, notre priorité</p>
        </div>
      </body>
      </html>
    `;

    this.mailService.sendEmail(this.to, this.subject, emailContent).subscribe({
      next: response => this.message = "Email envoyé avec succès !",
      error: error => this.message = "Erreur lors de l'envoi de l'email."
    });
  }
}