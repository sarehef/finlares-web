import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'ورود و ثبت‌نام',
    loadComponent: () => import('./components/auth-page/auth-page'),
  },
];

export default routes;
