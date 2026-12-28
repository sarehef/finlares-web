import { Routes } from '@angular/router';

import { HomeContent } from './services/home-content';
import { MarketTickerApi } from './services/market-ticker-api';
import { MarketTickerStore } from './services/market-ticker-store';

const routes: Routes = [
  {
    path: '',
    title: 'خانه',
    providers: [HomeContent, MarketTickerApi, MarketTickerStore],
    loadComponent: () => import('./components/home-page/home-page'),
  },
];

export default routes;
