import { Routes } from '@angular/router';

import { RiskAssessmentData } from './services/risk-assessment-data';

const routes: Routes = [
  {
    path: '',
    title: 'ریسک‌سنجی',
    providers: [RiskAssessmentData],
    loadComponent: () => import('./components/risk-assessment-page/risk-assessment-page'),
  },
];

export default routes;
