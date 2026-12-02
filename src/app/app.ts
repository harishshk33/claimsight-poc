import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ClaimFilters, HeaderFilter } from './header-filter/header-filter';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    HeaderFilter,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('claimsight-poc');

  onFiltersChange(filters: ClaimFilters): void {
    console.log('Selected filters:', filters);

    // Later:
    // this.dashboardService.getDashboard(filters).subscribe(...)
  }
}
