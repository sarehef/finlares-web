import { Component, input, output } from '@angular/core';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { AnalystSignal, SignalStatus } from '../../models/analyst.model';

/** Responsive immutable signal history table with empty-filter handling. */
@Component({
  selector: 'app-signal-history-table',
  imports: [EmptyState],
  templateUrl: './signal-history-table.html',
})
export class SignalHistoryTable {
  readonly signals = input.required<readonly AnalystSignal[]>();
  readonly showAnalystColumn = input(true);
  readonly resetFilters = output<void>();

  protected statusBadgeClass(status: SignalStatus): string {
    switch (status) {
      case 'successful':
        return 'text-bg-primary';
      case 'failed':
        return 'bg-body-tertiary text-body border';
      case 'modified':
        return 'text-bg-secondary';
      case 'canceled':
        return 'bg-body-secondary text-body-secondary border';
    }
  }
}
