import { Routes } from '@angular/router';

import { CatalogData } from './services/catalog-data';

const routes: Routes = [
  {
    path: '',
    title: 'آزمایشگاه محصول',
    providers: [CatalogData],
    loadComponent: () => import('./components/catalog-page/catalog-page'),
  },
];

export default routes;
