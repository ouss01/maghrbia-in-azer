import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <h2 class="text-2xl font-bold mb-6">Admin Settings</h2>
      <!-- Settings content will be added here -->
    </div>
  `
})
export class AdminSettingsComponent {}