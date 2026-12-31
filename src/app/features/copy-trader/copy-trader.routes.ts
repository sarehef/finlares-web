import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'کپی‌تریدر',
    loadComponent: () => import('./components/copy-trader-page/copy-trader-page'),
  },
];

export default routes;
