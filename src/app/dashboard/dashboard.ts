import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { HeaderFilter } from '../header-filter/header-filter';

@Component({
  selector: 'app-dashboard',
  imports: [MatIconModule, HeaderFilter],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {}
