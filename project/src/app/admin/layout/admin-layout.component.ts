import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AdminAuthService } from '../auth/admin-auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gray-100">
      <!-- Sidebar -->
      <div class="fixed inset-y-0 left-0 w-64 bg-[#004A8D] text-white">
        <div class="p-4">
          <img 
            src="https://www.maghrebia.com.tn/images/logo.png" 
            alt="Admin Logo" 
            class="h-12 w-auto brightness-0 invert"
          />
        </div>
        <nav class="mt-8">
          <a
            routerLink="/admin/dashboard"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
            <span>Dashboard</span>
          </a>
          <a
            routerLink="/admin/experts"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>Manage Experts</span>
          </a>
          <a
            routerLink="/admin/allContrats"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>Manage Contracts</span>
          </a>
          <a
            routerLink="/admin/allUsersAdmin"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span>Manage Partnership</span>
          </a>
          <a
            routerLink="/admin/agencies"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Manage Agencies</span>
          </a>
          

          <a
            routerLink="/admin/reports"
            routerLinkActive="bg-[#004A8D]/90 text-white"
            [routerLinkActiveOptions]="{exact: true}"
            class="flex items-center gap-3 px-4 py-3 hover:bg-[#004A8D]/80 transition-colors text-gray-300"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span>Damage Reports</span>
          </a>
          <button
            (click)="logout()"
            class="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-[#004A8D]/80 transition-colors"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Logout</span>
          </button>
        </nav>
      </div>

      <!-- Main Content -->
      <div class="ml-64 min-h-screen">
        <header class="bg-white shadow">
          <div class="px-6 py-4">
            <h1 class="text-2xl font-semibold text-gray-800">
              {{ getPageTitle() }}
            </h1>
          </div>
        </header>
        <main>
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class AdminLayoutComponent {
  constructor(
    private authService: AdminAuthService,
    private router: Router
  ) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin/adminlogin']);
  }

  getPageTitle(): string {
    const path = this.router.url;
    switch (path) {
      case '/admin/dashboard':
        return 'Dashboard';
      case '/admin/experts':
        return 'Manage Experts';
      case '/admin/agencies':
        return 'Manage Agencies';
      case '/admin/reports':
        return 'Damage Reports';
        case '/admin/allUsers':
          return 'Manage Partnerships';

          case '/admin/addPartenaire':
            return 'Add Partnership';
            case '/admin/statistics':
              return 'Statistics';
              case '/admin/statisticspartenaire':
                return 'Statistics';
              case '/admin/calendar':
                return 'Calendar';
            case '/admin/deletePartenaire':
              return 'Delete Partnership';
              case '/admin/updatePartenaire':
                return 'Update Partnership';
                case '/admin/updateContrat':
                  return 'Update Contracts';
                  case '/admin/deleteContrat':
                    return 'Delete Contracts';
                    case '/admin/allUsersAdmin':
                      return 'Manage Partnerships';
                       case '/admin/updatePartenaireEdit/:id': 
                        return 'Update Partnership';
               case '/admin/addContrat':
                 return 'Add Contracts';
               
                    case '/admin/allContrats':
                  return 'Manage Contracts';
case '/admin/contratDetails/:id':
  return 'Your Contract';

  

      default:
        return 'Admin Panel';
        case '/admin/contrat':
          return 'Manage Contracts';
    }
  }
}