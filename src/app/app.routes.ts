import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/home/home.routes'),
  },
  {
    path: 'analysts',
    loadChildren: () => import('./features/analysts/analysts.routes'),
  },
  {
    path: 'risk-assessment',
    loadChildren: () => import('./features/risk-assessment/risk-assessment.routes'),
  },
  {
    path: 'portfolio',
    loadChildren: () => import('./features/portfolio/portfolio.routes'),
  },
  {
    path: 'b2b',
    loadChildren: () => import('./features/b2b/b2b.routes'),
  },
  {
    path: '**',
    title: 'صفحه یافت نشد',
    loadComponent: () => import('./layout/not-found/not-found'),
  },
];
