import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { ClaimComponent } from './claim/claim';

export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'claims', component: ClaimComponent },
];
