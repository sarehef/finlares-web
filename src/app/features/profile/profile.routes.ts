import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'پروفایل کاربر',
    loadComponent: () => import('./components/profile-page/profile-page'),
  },
];

export default routes;
