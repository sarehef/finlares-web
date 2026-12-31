import { Component, OnInit, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { AnalystsStore, StatusFilter } from '../../services/analysts-store';
import { SignalCard } from '../signal-card/signal-card';
import { SignalHistoryTable } from '../signal-history-table/signal-history-table';

interface StatusFilterOption {
  readonly value: StatusFilter;
  readonly label: string;
}

/** Dedicated `/analysts/:id` detail page showing one analyst's independent history and optional pinned signal card. */
@Component({
  selector: 'app-analyst-detail-page',
  imports: [RouterLink, SignalCard, SignalHistoryTable, EmptyState, FaNumberPipe],
  templateUrl: './analyst-detail-page.html',
})
export default class AnalystDetailPage implements OnInit {
  readonly id = input.required<string>();
  /** Optional `?signal=<id>` query parameter passed from the marketplace card click. */
  readonly signal = input<string | undefined>(undefined);
  protected readonly store = inject(AnalystsStore);

  protected readonly statusOptions: readonly StatusFilterOption[] = [
    { value: 'all', label: 'همه' },
    { value: 'successful', label: 'موفق' },
    { value: 'failed', label: 'ناموفق' },
    { value: 'modified', label: 'اصلاح‌شده' },
    { value: 'canceled', label: 'لغوشده' },
  ];

  protected readonly analyst = computed(() => this.store.getAnalystById(this.id()));

  protected readonly selectedSignalItem = computed(() => {
    const signalId = this.signal();
    if (!signalId) return null;
    return (
      this.store
        .marketplaceSignals()
        .find((item) => item.signal.id === signalId && item.signal.analystId === this.id()) ??
      null
    );
  });

  protected readonly analystSignals = computed(() => this.store.getSignalsForAnalyst(this.id()));

  protected readonly statusCounts = computed(() =>
    this.store.getStatusCounts(this.analystSignals()),
  );

  protected readonly filteredSignals = computed(() => {
    const status = this.store.selectedStatus();
    const signals = this.analystSignals();
    return status === 'all' ? signals : signals.filter((s) => s.status === status);
  });

  ngOnInit(): void {
    this.store.load();
    this.store.resetStatusFilter();
  }

  protected countForStatus(status: StatusFilter): number {
    return this.statusCounts()[status];
  }
}
