import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-management',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2 class="text-2xl font-bold mb-6">Users Management</h2>
      <!-- Users management content will be added here -->
    </div>
  `
})
export class UsersManagementComponent {}