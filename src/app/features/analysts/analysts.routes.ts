import { Routes } from '@angular/router';

import { AnalystsApi } from './services/analysts-api';
import { AnalystsStore } from './services/analysts-store';

const routes: Routes = [
  {
    path: '',
    title: 'تحلیلگران مجازی',
    providers: [AnalystsApi, AnalystsStore],
    loadComponent: () => import('./components/analysts-page/analysts-page'),
  },
];

export default routes;
