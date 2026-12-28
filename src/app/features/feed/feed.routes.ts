import { Routes } from '@angular/router';

import { FeedData } from './services/feed-data';
import { FeedStore } from './services/feed-store';

const routes: Routes = [
  {
    path: '',
    providers: [FeedData, FeedStore],
    children: [
      {
        path: '',
        title: 'فید و مقالات',
        loadComponent: () => import('./components/feed-page/feed-page'),
      },
      {
        path: ':id',
        title: 'مطالعه مقاله',
        loadComponent: () => import('./components/article-detail-page/article-detail-page'),
      },
    ],
  },
];

export default routes;
