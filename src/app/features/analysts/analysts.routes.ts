import { Routes } from '@angular/router';

import { AnalystsApi } from './services/analysts-api';
import { AnalystsStore } from './services/analysts-store';

const routes: Routes = [
  {
    path: '',
    providers: [AnalystsApi, AnalystsStore],
    children: [
      {
        path: '',
        title: 'بازارکده سیگنال',
        loadComponent: () => import('./components/analysts-page/analysts-page'),
      },
      {
        path: ':id',
        title: 'جزئیات تحلیلگر',
        loadComponent: () => import('./components/analyst-detail-page/analyst-detail-page'),
      },
    ],
  },
];

export default routes;
