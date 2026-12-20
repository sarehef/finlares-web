import { Routes } from '@angular/router';

import { PortfolioData } from './services/portfolio-data';

const routes: Routes = [
  {
    path: '',
    title: 'سبد سرمایه‌گذاری',
    providers: [PortfolioData],
    loadComponent: () => import('./components/portfolio-page/portfolio-page'),
  },
];

export default routes;
