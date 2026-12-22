import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'درباره ما',
    loadComponent: () => import('./components/about-page/about-page'),
  },
];

export default routes;
