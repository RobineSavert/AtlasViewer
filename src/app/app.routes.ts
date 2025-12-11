// src/app/app.routes.ts (or wherever your routes are)
import { Routes } from '@angular/router';
import { DimensionViewComponent } from './features/atlas/pages/dimension-view/dimension-view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'world', pathMatch: 'full' },
  { path: ':id', component: DimensionViewComponent },
];
