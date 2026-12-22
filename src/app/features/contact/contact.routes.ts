import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'تماس با ما',
    loadComponent: () => import('./components/contact-page/contact-page'),
  },
];

export default routes;
