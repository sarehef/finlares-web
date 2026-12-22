import { Routes } from '@angular/router';

import { FeedData } from './services/feed-data';

const routes: Routes = [
  {
    path: '',
    title: 'فید و مقالات',
    providers: [FeedData],
    loadComponent: () => import('./components/feed-page/feed-page'),
  },
];

export default routes;
