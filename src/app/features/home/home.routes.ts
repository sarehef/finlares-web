import { Routes } from '@angular/router';

import { HomeContent } from './services/home-content';

const routes: Routes = [
  {
    path: '',
    title: 'خانه',
    providers: [HomeContent],
    loadComponent: () => import('./components/home-page/home-page'),
  },
];

export default routes;
