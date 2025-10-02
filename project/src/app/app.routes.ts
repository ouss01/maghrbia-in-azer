import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import des composants
import { HomeComponent } from './home/home.component';
import { ReservationComponent } from './reservation/reservation.component';
import { ReservationConfirmedComponent } from './reservation/components/reservation-confirmed.component';
import { DamageReportComponent } from './damage-report/damage-report.component';
import { TrackReportComponent } from './damage-report/track-report.component';
import { DamageSubmittedComponent } from './damage-report/damage-submitted.component';
import { AdminLayoutComponent } from './admin/layout/admin-layout.component';
import { AdminLoginComponent } from './admin/auth/admin-login.component';
import { AdminDashboardComponent } from './admin/dashboard/admin-dashboard.component';
import { ExpertsManagementComponent } from './admin/experts/experts-management.component';
import { AgencyManagementComponent } from './admin/agency/agency-management.component';
import { DamageReportsManagementComponent } from './admin/reports/damage-reports-management.component';
import { QuoteComponent } from './quote/quote.component';
import { AllUsersComponent } from './admin/contrat/allUsers';
import { AddPartenaireComponent } from './admin/contrat/addPartenaire';
import { UpdatePartenaireEditComponent } from './admin/contrat/updatePartenaireEdit';
import { AllUsersAdminComponent } from './admin/contrat/allUsersadmin';
import { AllContratsComponent } from './admin/contrat/allContrats';
import { AddContratComponent } from './admin/contrat/addContrat';
import { ContratDetailsComponent } from './admin/contrat/contratDetails';
import { UpdateContratEditComponent } from './admin/contrat/updateContratEdit';
import { RenewContratComponent } from './admin/contrat/renewContrat';
import { AllContratsUserComponent } from './admin/contrat/allContratsUser';
import { UserContratDetailsComponent } from './admin/contrat/userContratDetails';
import { PartenaireInfoComponent } from './admin/contrat/PartenaireInfo'; // Casse corrigée si nécessaire
import { PartnershipComponent } from './admin/contrat/partnership';
import { MailComponent } from './admin/contrat/mail';
import { RenewContratUserComponent } from './admin/contrat/renewContratUser';
import { CalendarComponent } from './admin/contrat/calendar';
import { StatisticsComponent } from './admin/contrat/statistics';

import { PartnerInfoAdminComponent } from './admin/contrat/PartnerInfoAdmin'; // Casse corrigée si nécessaire
import { StatisticsPartenaireComponent } from './admin/contrat/statisticspartenaire';

// Configuration des routes
export const routes: Routes = [
  // Routes publiques (accessibles sans login)

  // Routes principales (publiques ou semi-protégées)
  { path: '', component: HomeComponent },
  { path: 'quote', component: QuoteComponent },
  { path: 'reservation', component: ReservationComponent },
  { path: 'partnership', component: PartnershipComponent },
  { path: 'reservation/confirmed', component: ReservationConfirmedComponent },
  { path: 'renewContratUser/:id', component: RenewContratUserComponent },
  { path: 'report/new', component: DamageReportComponent },
  { path: 'report/track', component: TrackReportComponent },
  { path: 'report/submitted', component: DamageSubmittedComponent },
  { path: 'allContratsUser', component: AllContratsUserComponent },
  { path: 'usercontratDetails/:id', component: UserContratDetailsComponent },
  { path: 'mail', component: MailComponent },

  {
    path: 'admin',
    component: AdminLayoutComponent,
    
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'experts', component: ExpertsManagementComponent },
      { path: 'agencies', component: AgencyManagementComponent },
      { path: 'reports', component: DamageReportsManagementComponent },
      { path: 'allUsers', component: AllUsersComponent },
      { path: 'allUsersAdmin', component: AllUsersAdminComponent },
      { path: 'calendar', component: CalendarComponent },
      { path: 'addPartenaire', component: AddPartenaireComponent },
      { path: 'updatePartenaireEdit/:id', component: UpdatePartenaireEditComponent },
      { path: 'updateContratEdit/:id', component: UpdateContratEditComponent },
      { path: 'allContrats', component: AllContratsComponent },
      { path: 'partenaire-info-admin/:id', component: PartnerInfoAdminComponent },
      { path: 'contratDetails/:id', component: ContratDetailsComponent },
      { path: 'statistics', component: StatisticsComponent },
      { path: 'statisticspartenaire', component: StatisticsPartenaireComponent },
      { path: 'renewContrat/:id', component: RenewContratComponent },
      { path: 'partenaire-info/:id', component: PartenaireInfoComponent },
      { path: 'addContrat', component: AddContratComponent }
    ]
  },

  // Route catch-all pour les chemins non définis (optionnel)
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }