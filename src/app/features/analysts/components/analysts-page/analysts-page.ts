import { Component, OnInit, inject } from '@angular/core';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import { AnalystsStore, StatusFilter } from '../../services/analysts-store';
import { AnalystCard } from '../analyst-card/analyst-card';
import { SignalHistoryTable } from '../signal-history-table/signal-history-table';

interface StatusFilterOption {
  readonly value: StatusFilter;
  readonly label: string;
}

/** Container page for `/analysts`: directory + transparent immutable signal history. */
@Component({
  selector: 'app-analysts-page',
  imports: [AnalystCard, SignalHistoryTable, DisclaimerBanner, EmptyState, FaNumberPipe],
  templateUrl: './analysts-page.html',
})
export default class AnalystsPage implements OnInit {
  protected readonly store = inject(AnalystsStore);

  protected readonly statusOptions: readonly StatusFilterOption[] = [
    { value: 'all', label: 'همه' },
    { value: 'successful', label: 'موفق' },
    { value: 'failed', label: 'ناموفق' },
    { value: 'modified', label: 'اصلاح‌شده' },
    { value: 'canceled', label: 'لغوشده' },
  ];

  ngOnInit(): void {
    this.store.load();
  }

  protected countForStatus(status: StatusFilter): number {
    return this.store.statusCounts()[status];
  }

  protected onAnalystCardSelect(analystId: string): void {
    const nextId = this.store.selectedAnalystId() === analystId ? 'all' : analystId;
    this.store.selectAnalyst(nextId);
  }

  protected onAnalystSelectChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.store.selectAnalyst(value);
  }
}
