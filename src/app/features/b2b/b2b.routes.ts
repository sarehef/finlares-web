import { Routes } from '@angular/router';

import { B2bContent } from './services/b2b-content';

const routes: Routes = [
  {
    path: '',
    title: 'راهکارهای سازمانی',
    providers: [B2bContent],
    loadComponent: () => import('./components/b2b-page/b2b-page'),
  },
];

export default routes;
