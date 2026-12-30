import { Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/home/home.routes'),
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadChildren: () => import('./features/auth/auth.routes'),
  },
  {
    path: 'analysts',
    loadChildren: () => import('./features/analysts/analysts.routes'),
  },
  {
    path: 'feed',
    loadChildren: () => import('./features/feed/feed.routes'),
  },
  {
    path: 'pricing',
    loadChildren: () => import('./features/pricing/pricing.routes'),
  },
  {
    path: 'catalog',
    loadChildren: () => import('./features/catalog/catalog.routes'),
  },
  {
    path: 'copy-trader',
    loadChildren: () => import('./features/copy-trader/copy-trader.routes'),
  },
  {
    path: 'about',
    loadChildren: () => import('./features/about/about.routes'),
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.routes'),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadChildren: () => import('./features/profile/profile.routes'),
  },
  {
    path: 'cart',
    loadChildren: () => import('./features/cart/cart.routes'),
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
    path: 'terms',
    loadChildren: () => import('./features/terms/terms.routes'),
  },
  {
    path: 'support',
    loadChildren: () => import('./features/support/support.routes'),
  },
  {
    path: '**',
    title: 'صفحه یافت نشد',
    loadComponent: () => import('./layout/not-found/not-found'),
  },
];
