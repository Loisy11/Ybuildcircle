import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then(m => m.HomeComponent),
  },
  {
    path: 'resources',
    loadComponent: () => import('./resources/resources').then(m => m.ResourcesComponent),
  },
  { path: '**', redirectTo: '' },
];
