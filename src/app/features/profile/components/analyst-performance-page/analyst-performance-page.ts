import { Component, inject } from '@angular/core';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { ProfileStore } from '../../services/profile-store';

/** Performance transparency overview for verified analysts. */
@Component({
  selector: 'app-analyst-performance-page',
  imports: [FaNumberPipe],
  templateUrl: './analyst-performance-page.html',
})
export default class AnalystPerformancePage {
  protected readonly store = inject(ProfileStore);

  protected ratioPct(count: number): number {
    const total = this.store.analystMetrics().totalSignals;
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }
}
