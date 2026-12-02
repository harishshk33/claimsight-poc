import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

export interface ClaimFilters {
  startDate: Date | null;
  endDate: Date | null;
  payer: string;
  department: string;
}
@Component({
  selector: 'app-header-filter',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './header-filter.html',
  styleUrl: './header-filter.scss',
})
export class HeaderFilter {
  @Output() filtersChange = new EventEmitter<ClaimFilters>();

  startDate: Date | null = new Date(2026, 9, 1);
  endDate: Date | null = new Date(2026, 10, 30);

  selectedPayer = 'All';
  selectedDepartment = 'All';

  emitFilters(): void {
    this.filtersChange.emit({
      startDate: this.startDate,
      endDate: this.endDate,
      payer: this.selectedPayer,
      department: this.selectedDepartment,
    });
  }
}
