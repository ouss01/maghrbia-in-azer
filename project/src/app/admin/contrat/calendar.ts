import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular'; // Importez le module FullCalendar
import { CalendarOptions } from '@fullcalendar/core'; // Import des options de FullCalendar
import dayGridPlugin from '@fullcalendar/daygrid'; // Plugin pour vue mensuelle
import timeGridPlugin from '@fullcalendar/timegrid'; // Plugin pour vue hebdo/jour
import interactionPlugin from '@fullcalendar/interaction'; // Plugin pour interactions
import { ContratService } from './contrat.service'; // Votre service pour récupérer les contrats

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [FullCalendarModule], // Ajoutez FullCalendarModule ici
  template: `
    <div class="calendar-container">
      <!-- Bouton Retour -->
      <button (click)="goBack()" class="back-button mb-4">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to Contracts
      </button>

      <!-- FullCalendar -->
      <full-calendar [options]="calendarOptions"></full-calendar>
    </div>
  `,
  styles: [`
    .calendar-container {
      max-width: 1200px;
      margin: 40px auto;
      padding: 20px;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .back-button {
      display: flex;
      align-items: center;
      padding: 10px 20px;
      background-color: #004A8D;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .back-button:hover {
      background-color: #003366;
    }

    /* Styles pour personnaliser FullCalendar */
    :host ::ng-deep .fc {
      font-family: 'Arial', sans-serif;
    }

    :host ::ng-deep .fc-toolbar-title {
      font-size: 1.5rem;
      font-weight: bold;
      color: #004A8D;
    }

    :host ::ng-deep .fc-button {
      background-color: #004A8D;
      border: none;
      color: white;
    }

    :host ::ng-deep .fc-button:hover {
      background-color: #003366;
    }

    :host ::ng-deep .fc-event {
      background-color: #28a745; /* Vert pour les contrats signés */
      border: 1px solid #218838;
      color: black; /* Écriture en noir pour les événements */
      border-radius: 4px;
      padding: 2px 5px;
    }

    /* Style pour les événements non signés */
    :host ::ng-deep .fc-event[style*="background-color: #dc3545"] {
      background-color: #dc3545; /* Rouge pour les contrats non signés */
      border: 1px solid #c82333;
      color: black; /* Écriture en noir */
    }

    /* Style pour les jours de la semaine (Sun, Mon, Tue, etc.) */
    :host ::ng-deep .fc-col-header-cell a,
    :host ::ng-deep .fc-col-header-cell-cushion {
      color: black !important; /* Force les jours de la semaine en noir */
      text-decoration: none; /* Supprime les soulignements si présents */
    }

    /* Style pour les numéros des dates (4, 5, etc.) dans la vue mensuelle */
    :host ::ng_deep .fc-daygrid-day-number {
      color: black !important; /* Force les numéros des jours en noir */
      text-decoration: none; /* Supprime les soulignements si présents */
    }

    /* Style pour les heures (12am, 1am, etc.) dans les vues Week et Day */
    :host ::ng-deep .fc-timegrid-slot-label {
      color: black !important; /* Force les heures en noir */
    }
  `]
})
export class CalendarComponent implements OnInit {
  calendarOptions: CalendarOptions; // Options pour FullCalendar
  contrats: any[] = []; // Liste des contrats

  constructor(
    private contratService: ContratService,
    private router: Router
  ) {
    // Initialisation des options du calendrier
    this.calendarOptions = {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin], // Plugins utilisés
      initialView: 'dayGridMonth', // Vue initiale : mois
      headerToolbar: {
        left: 'prev,next today', // Boutons de navigation
        center: 'title', // Titre du mois
        right: 'dayGridMonth,timeGridWeek,timeGridDay' // Options de vue
      },
      events: [], // Événements à afficher (sera rempli plus tard)
      eventClick: this.handleEventClick.bind(this), // Gestionnaire de clic sur événement
      height: 'auto', // Hauteur automatique
      editable: true, // Permet de déplacer les événements
      selectable: true, // Permet de sélectionner des plages
      selectMirror: true,
      dayMaxEvents: true // Limite le nombre d'événements affichés par jour
    };
  }

  ngOnInit() {
    this.fetchContrats(); // Récupérer les contrats au chargement
  }

  // Récupérer les contrats depuis le service
  fetchContrats() {
    this.contratService.getAllContrats().subscribe((data) => {
      this.contrats = data;
      this.loadEvents(); // Charger les événements dans le calendrier
    });
  }

  // Charger les événements dans le calendrier
  loadEvents() {
    const events = this.contrats.map(contrat => ({
      id: contrat.idContrat.toString(), // ID unique pour chaque événement
      title: `Contract ${contrat.numContrat} - ${contrat.partenaire?.name || 'Unknown'}`, // Titre de l'événement
      start: contrat.startDate, // Date de début
      end: contrat.endDate, // Date de fin
      backgroundColor: contrat.signature ? '#28a745' : '#dc3545', // Vert si signé, rouge sinon
      extendedProps: {
        signed: !!contrat.signature, // Statut de signature
        banned: contrat.banned || false // Statut de bannissement
      }
    }));

    // Mettre à jour les options du calendrier avec les événements
    this.calendarOptions = {
      ...this.calendarOptions,
      events: events
    };
  }

  // Gestionnaire de clic sur un événement
  handleEventClick(clickInfo: any) {
    const contratId = clickInfo.event.id;
    const isSigned = clickInfo.event.extendedProps.signed;
    const isBanned = clickInfo.event.extendedProps.banned;

    if (isBanned) {
      alert('This contract is banned and cannot be viewed.');
    } else {
      this.router.navigate([`/usercontratDetails/${contratId}`]);
    }
  }

  // Retour à la liste des contrats
  goBack() {
    this.router.navigate(['/admin/allContrats']);
  }
}