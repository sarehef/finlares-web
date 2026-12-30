import { Routes } from '@angular/router';

import { PricingData } from './services/pricing-data';

const routes: Routes = [
  {
    path: '',
    title: 'تعرفه و مدل‌های تجاری',
    providers: [PricingData],
    loadComponent: () => import('./components/pricing-page/pricing-page'),
  },
];

export default routes;

