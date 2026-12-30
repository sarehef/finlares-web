import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'پشتیبانی',
    loadComponent: () => import('./components/support-page/support-page'),
  },
];

export default routes;
