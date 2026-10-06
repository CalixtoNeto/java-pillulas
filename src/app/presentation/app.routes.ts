import { Routes } from '@angular/router';

export const rotas: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'trilha/:categoria',
    loadComponent: () =>
      import('./trail/trilha.component').then((m) => m.TrilhaComponent),
  },
  {
    path: 'licao/:id',
    loadComponent: () =>
      import('./lesson/licao.component').then((m) => m.LicaoComponent),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
