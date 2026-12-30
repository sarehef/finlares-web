import { Routes } from '@angular/router';

import { MarketTickerApi } from './services/market-ticker-api';
import { MarketTickerStore } from './services/market-ticker-store';

const routes: Routes = [
  {
    path: '',
    title: 'خانه',
    providers: [MarketTickerApi, MarketTickerStore],
    loadComponent: () => import('./components/home-page/home-page'),
  },
];

export default routes;
