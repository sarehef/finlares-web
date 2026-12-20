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
        return 'text-bg-success';
      case 'failed':
        return 'text-bg-danger';
      case 'modified':
        return 'text-bg-warning';
      case 'canceled':
        return 'text-bg-secondary';
    }
  }
}
