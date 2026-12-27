import { Routes } from '@angular/router';

import { CatalogData } from './services/catalog-data';

const routes: Routes = [
  {
    path: '',
    title: 'کاتالوگ MVP و Prototype',
    providers: [CatalogData],
    loadComponent: () => import('./components/catalog-page/catalog-page'),
  },
];

export default routes;
