import { Routes } from '@angular/router';

import { ProfileStore } from './services/profile-store';

const routes: Routes = [
  {
    path: '',
    providers: [ProfileStore],
    loadComponent: () => import('./components/profile-shell/profile-shell'),
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'نمای کلی حساب',
        loadComponent: () => import('./components/profile-page/profile-page'),
      },
      {
        path: 'account',
        title: 'اطلاعات حساب',
        loadComponent: () => import('./components/profile-account-page/profile-account-page'),
      },
      {
        path: 'settings',
        title: 'تنظیمات و اعلان‌ها',
        loadComponent: () => import('./components/profile-settings-page/profile-settings-page'),
      },
      {
        path: 'portfolio',
        title: 'پروفایل ریسک و سبد',
        loadComponent: () => import('./components/profile-portfolio-page/profile-portfolio-page'),
      },
      {
        path: 'signals',
        title: 'سیگنال‌ها و سبد خرید',
        loadComponent: () => import('./components/profile-signals-page/profile-signals-page'),
      },
      {
        path: 'watchlist',
        title: 'تحلیلگران دنبال‌شده',
        loadComponent: () => import('./components/profile-watchlist-page/profile-watchlist-page'),
      },
      {
        path: 'subscription',
        title: 'اشتراک و فاکتورها',
        loadComponent: () =>
          import('./components/profile-subscription-page/profile-subscription-page'),
      },
      {
        path: 'analyst-studio',
        title: 'میز کار و انتشار سیگنال',
        loadComponent: () => import('./components/analyst-studio-page/analyst-studio-page'),
      },
      {
        path: 'my-signals',
        title: 'تاریخچه و اصلاح سیگنال',
        loadComponent: () => import('./components/analyst-signals-page/analyst-signals-page'),
      },
      {
        path: 'performance',
        title: 'عملکرد و اعتبار تحلیلگر',
        loadComponent: () =>
          import('./components/analyst-performance-page/analyst-performance-page'),
      },
      {
        path: 'earnings',
        title: 'درآمد و تسویه‌حساب',
        loadComponent: () => import('./components/analyst-earnings-page/analyst-earnings-page'),
      },
    ],
  },
];

export default routes;
