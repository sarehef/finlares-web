import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    title: 'سبد خرید',
    loadComponent: () => import('./components/cart-page/cart-page'),
  },
];

export default routes;
