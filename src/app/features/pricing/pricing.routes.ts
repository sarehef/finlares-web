import { Routes } from '@angular/router';

import { PricingData } from './services/pricing-data';

const routes: Routes = [
  {
    path: '',
    title: 'تعرفه‌ها و پلن‌های دسترسی',
    providers: [PricingData],
    loadComponent: () => import('./components/pricing-page/pricing-page'),
  },
];

export default routes;

