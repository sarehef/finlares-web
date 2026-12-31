import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  SIGNAL_DIRECTION_LABELS,
  SIGNAL_OUTCOME_LABELS,
  SignalOutcomeStatus,
} from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

type SignalFilter = SignalOutcomeStatus | 'all';

/** Full immutable signal history table with inline modify & cancel actions (never deletes). */
@Component({
  selector: 'app-analyst-signals-page',
  imports: [FormsModule, FaNumberPipe],
  templateUrl: './analyst-signals-page.html',
})
export default class AnalystSignalsPage {
  protected readonly store = inject(ProfileStore);

  protected readonly directionLabels = SIGNAL_DIRECTION_LABELS;
  protected readonly statusLabels = SIGNAL_OUTCOME_LABELS;

  protected readonly selectedFilter = signal<SignalFilter>('all');
  protected readonly activeEditId = signal<string | null>(null);
  protected editNote = '';

  protected readonly filters: readonly { readonly value: SignalFilter; readonly label: string }[] = [
    { value: 'all', label: 'همه' },
    { value: 'active', label: 'فعال' },
    { value: 'successful', label: 'موفق' },
    { value: 'failed', label: 'ناموفق' },
    { value: 'modified', label: 'اصلاح‌شده' },
    { value: 'canceled', label: 'لغوشده' },
  ];

  protected readonly filteredSignals = computed(() => {
    const filter = this.selectedFilter();
    const list = this.store.analystSignals();
    return filter === 'all' ? list : list.filter((sig) => sig.status === filter);
  });

  protected countFor(filter: SignalFilter): number {
    const metrics = this.store.analystMetrics();
    switch (filter) {
      case 'all':
        return metrics.totalSignals;
      case 'active':
        return metrics.activeCount;
      case 'successful':
        return metrics.successfulCount;
      case 'failed':
        return metrics.failedCount;
      case 'modified':
        return metrics.modifiedCount;
      case 'canceled':
        return metrics.canceledCount;
    }
  }

  protected openModify(id: string): void {
    this.activeEditId.set(id);
    this.editNote = '';
  }

  protected submitModify(id: string): void {
    if (!this.editNote.trim()) return;
    this.store.modifySignal(id, this.editNote);
    this.activeEditId.set(null);
    this.editNote = '';
  }

  protected cancelSignal(id: string): void {
    this.store.cancelSignal(id, 'لغو توسط تحلیلگر با حفظ تاریخچه.');
    if (this.activeEditId() === id) {
      this.activeEditId.set(null);
    }
  }
}
