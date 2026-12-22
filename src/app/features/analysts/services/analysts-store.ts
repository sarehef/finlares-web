import { Service, computed, inject, signal } from '@angular/core';

import { IDLE, LoadState } from '../../../shared/models/load-state.model';
import { AnalystProfile, AnalystSignal, SignalStatus } from '../models/analyst.model';
import { AnalystsApi, AnalystsPayload } from './analysts-api';

export type StatusFilter = SignalStatus | 'all';

export interface StatusCountSummary {
  readonly all: number;
  readonly successful: number;
  readonly failed: number;
  readonly modified: number;
  readonly canceled: number;
}

/** Route-scoped signal store shared between `/analysts` and `/analysts/:id`. */
@Service({ autoProvided: false })
export class AnalystsStore {
  private readonly api = inject(AnalystsApi);

  readonly state = signal<LoadState<AnalystsPayload, string>>(IDLE);
  readonly selectedStatus = signal<StatusFilter>('all');

  readonly analysts = computed<readonly AnalystProfile[]>(() => {
    const current = this.state();
    return current.status === 'success' ? current.data.analysts : [];
  });

  readonly allSignals = computed<readonly AnalystSignal[]>(() => {
    const current = this.state();
    return current.status === 'success' ? current.data.signals : [];
  });

  readonly averageWinRate = computed<number>(() => {
    const list = this.analysts();
    if (list.length === 0) return 0;
    return Math.round(
      list.reduce((sum, analyst) => sum + analyst.metrics.winRatePercent, 0) / list.length,
    );
  });

  load(): void {
    if (this.state().status === 'success') return;
    try {
      const data = this.api.fetchAnalystsData();
      this.state.set({ status: 'success', data });
    } catch {
      this.state.set({ status: 'error', error: 'بارگذاری اطلاعات تحلیلگران ناموفق بود.' });
    }
  }

  getAnalystById(id: string): AnalystProfile | null {
    return this.analysts().find((a) => a.id === id) ?? null;
  }

  getSignalsForAnalyst(id: string): readonly AnalystSignal[] {
    return this.allSignals().filter((s) => s.analystId === id);
  }

  getStatusCounts(signals: readonly AnalystSignal[]): StatusCountSummary {
    return {
      all: signals.length,
      successful: signals.filter((s) => s.status === 'successful').length,
      failed: signals.filter((s) => s.status === 'failed').length,
      modified: signals.filter((s) => s.status === 'modified').length,
      canceled: signals.filter((s) => s.status === 'canceled').length,
    };
  }

  selectStatus(status: StatusFilter): void {
    this.selectedStatus.set(status);
  }

  resetStatusFilter(): void {
    this.selectedStatus.set('all');
  }
}
