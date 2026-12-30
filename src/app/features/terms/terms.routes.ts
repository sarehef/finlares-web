import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'قوانین و مقررات',
    loadComponent: () => import('./components/terms-page/terms-page'),
  },
];

export default routes;
