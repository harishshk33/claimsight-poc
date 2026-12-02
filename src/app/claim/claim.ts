import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { HttpClient } from '@angular/common/http';
import { ColDef, GridOptions, themeQuartz } from 'ag-grid-community';
import { Claim } from '../_model/claim.model';
@Component({
  selector: 'app-claim',
  imports: [AgGridAngular, CommonModule],
  templateUrl: './claim.html',
  styleUrl: './claim.scss',
})
export class ClaimComponent {
  rows: Claim[] = [];
  filteredRows: Claim[] = [];
  selected: Claim | null = null;
  search = '';
  status = '';
  payer = '';
  gridTheme = themeQuartz;
  gridOptions: GridOptions = { pagination: true, paginationPageSize: 10, animateRows: true };
  defaultColDef: ColDef = { sortable: true, filter: true, resizable: true };
  columnDefs: ColDef[] = [
    { field: 'claimId', headerName: 'Claim ID', minWidth: 125 },
    { field: 'patientId', headerName: 'Patient ID', minWidth: 120 },
    { field: 'submissionDate', headerName: 'Submission Date', minWidth: 140 },
    { field: 'payer', minWidth: 140 },
    { field: 'department', minWidth: 135 },
    { field: 'category', minWidth: 120 },
    {
      field: 'submittedAmount',
      headerName: 'Amount',
      minWidth: 130,
      valueFormatter: (p) =>
        p.value == null
          ? ''
          : new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 0,
            }).format(p.value),
    },
    {
      field: 'status',
      minWidth: 110,
      cellClass: (p) =>
        p.value === 'Denied' ? 'status-denied' : p.value === 'Paid' ? 'status-paid' : '',
    },
    { field: 'denialCode', headerName: 'Denial Code', minWidth: 120 },
    { field: 'denialDescription', headerName: 'Denial Description', minWidth: 250 },
    { field: 'themeId', headerName: 'Theme', minWidth: 130 },
  ];
  constructor(private http: HttpClient) {}
  ngOnInit() {
    this.reload();
  }
  reload() {
    this.http.get<Claim[]>('/api/claims').subscribe((data) => {
      this.rows = data;
      this.applyFilters();
    });
  }
  onSearch(e: Event) {
    this.search = (e.target as HTMLInputElement).value.toLowerCase();
    this.applyFilters();
  }
  onStatus(e: Event) {
    this.status = (e.target as HTMLSelectElement).value;
    this.applyFilters();
  }
  onPayer(e: Event) {
    this.payer = (e.target as HTMLSelectElement).value;
    this.applyFilters();
  }
  applyFilters() {
    this.filteredRows = this.rows.filter(
      (c) =>
        (!this.status || c.status === this.status) &&
        (!this.payer || c.payer === this.payer) &&
        (!this.search ||
          [c.claimId, c.patientId, c.denialDescription, c.denialCode]
            .filter(Boolean)
            .some((v) => String(v).toLowerCase().includes(this.search))),
    );
  }
  selectRow(e: any) {
    this.selected = e.data;
  }
  themeName(id: string | null) {
    return (
      (
        {
          AUTH_001: 'Authorization Process Failure',
          PATIENT_001: 'Patient Information Errors',
          TIMELY_001: 'Late Claim Submission',
          CODING_001: 'Coding Mismatch',
          ELIG_001: 'Eligibility / Coverage Issue',
        } as any
      )[id || ''] || '—'
    );
  }
}
