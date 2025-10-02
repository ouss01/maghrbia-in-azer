import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface DashboardMetric {
  title: string;
  value: number;
  change: number;
  icon: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  registered: string;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6 space-y-6">
      <!-- Metrics Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let metric of metrics" 
          class="bg-white p-6 rounded-xl shadow-sm">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-gray-600">{{ metric.title }}</p>
              <p class="text-2xl font-bold mt-2">{{ metric.value }}</p>
              <div class="flex items-center mt-2">
                <span [class]="'text-sm ' + (metric.change >= 0 ? 'text-green-600' : 'text-red-600')">
                  {{ metric.change >= 0 ? '+' : '' }}{{ metric.change }}%
                </span>
                <span class="text-sm text-gray-600 ml-1">vs last month</span>
              </div>
            </div>
            <div [class]="'w-12 h-12 rounded-full flex items-center justify-center ' + 
              (metric.change >= 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600')">
              <svg class="w-6 h-6 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path [attr.d]="metric.icon"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Users List -->
      <div class="bg-white rounded-lg shadow-sm">
        <!-- Search Bar -->
        <div class="p-4 border-b border-gray-100">
          <div class="relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              [(ngModel)]="searchTerm"
              placeholder="Search users..."
              class="pl-10 w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            >
          </div>
        </div>

        <!-- Users Table -->
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="text-left text-sm text-gray-500 border-b border-gray-200">
                <th class="px-6 py-4">Name</th>
                <th class="px-6 py-4">Email</th>
                <th class="px-6 py-4">Date Registered</th>
                <th class="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of filteredUsers" class="border-b border-gray-100 last:border-0">
                <td class="px-6 py-4">{{ user.name }}</td>
                <td class="px-6 py-4">{{ user.email }}</td>
                <td class="px-6 py-4">{{ user.registered }}</td>
                <td class="px-6 py-4">
                  <button class="text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                    <svg class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                    <span>View Details</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p class="text-sm text-gray-500">
            Showing {{ indexOfFirstUser + 1 }} to {{ Math.min(indexOfLastUser, filteredUsers.length) }} of {{ filteredUsers.length }} users
          </p>
          <div class="flex items-center gap-2">
            <button
              (click)="setCurrentPage(currentPage - 1)"
              [disabled]="currentPage === 1"
              class="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <button
              *ngFor="let page of getPageNumbers()"
              (click)="setCurrentPage(page)"
              [class]="'px-3 py-1 rounded-md ' + (currentPage === page
                ? 'bg-primary text-white'
                : 'hover:bg-gray-100')"
            >
              {{ page }}
            </button>
            <button
              (click)="setCurrentPage(currentPage + 1)"
              [disabled]="currentPage === totalPages"
              class="p-2 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent {
  metrics: DashboardMetric[] = [
    {
      title: 'Total Users',
      value: 2451,
      change: 12.5,
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
    },
    {
      title: 'New Users (This Month)',
      value: 145,
      change: 8.2,
      icon: 'M12 4v16m8-8H4'
    },
    {
      title: 'Active Policies',
      value: 1832,
      change: -2.4,
      icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
    },
    {
      title: 'Pending Claims',
      value: 64,
      change: 15.3,
      icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
    }
  ];

  users: User[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', registered: '01/01/2025' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', registered: '02/01/2025' },
    { id: 3, name: 'Mike Johnson', email: 'mike.j@example.com', registered: '03/01/2025' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah.w@example.com', registered: '04/01/2025' },
    { id: 5, name: 'Tom Brown', email: 'tom.b@example.com', registered: '05/01/2025' },
    { id: 6, name: 'Emily Davis', email: 'emily.d@example.com', registered: '06/01/2025' },
    { id: 7, name: 'David Miller', email: 'david.m@example.com', registered: '07/01/2025' },
    { id: 8, name: 'Lisa Anderson', email: 'lisa.a@example.com', registered: '08/01/2025' },
  ];

  searchTerm: string = '';
  currentPage: number = 1;
  usersPerPage: number = 5;
  Math = Math;

  get filteredUsers(): User[] {
    return this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get totalPages(): number {
    return Math.ceil(this.filteredUsers.length / this.usersPerPage);
  }

  get indexOfLastUser(): number {
    return this.currentPage * this.usersPerPage;
  }

  get indexOfFirstUser(): number {
    return this.indexOfLastUser - this.usersPerPage;
  }

  get currentUsers(): User[] {
    return this.filteredUsers.slice(this.indexOfFirstUser, this.indexOfLastUser);
  }

  setCurrentPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}