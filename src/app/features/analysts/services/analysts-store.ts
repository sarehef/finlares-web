import { Service, computed, inject, signal } from '@angular/core';

import { IDLE, LoadState } from '../../../shared/models/load-state.model';
import { AnalystSignal, SignalStatus, VirtualAnalyst } from '../models/analyst.model';
import { AnalystsApi, AnalystsPayload } from './analysts-api';

export type StatusFilter = SignalStatus | 'all';

export interface StatusCountSummary {
  readonly all: number;
  readonly successful: number;
  readonly failed: number;
  readonly modified: number;
  readonly canceled: number;
}

/**
 * Route-scoped signal store for Virtual Analysts and complete signal history.
 * Defaults to showing ALL analysts and ALL statuses (no cherry-picking).
 */
@Service({ autoProvided: false })
export class AnalystsStore {
  private readonly api = inject(AnalystsApi);

  readonly state = signal<LoadState<AnalystsPayload, string>>(IDLE);
  readonly selectedAnalystId = signal<string>('all');
  readonly selectedStatus = signal<StatusFilter>('all');

  readonly analysts = computed<readonly VirtualAnalyst[]>(() => {
    const current = this.state();
    return current.status === 'success' ? current.data.analysts : [];
  });

  readonly signalsByAnalyst = computed<readonly AnalystSignal[]>(() => {
    const current = this.state();
    if (current.status !== 'success') return [];
    const analystId = this.selectedAnalystId();
    return analystId === 'all'
      ? current.data.signals
      : current.data.signals.filter((s) => s.analystId === analystId);
  });

  readonly statusCounts = computed<StatusCountSummary>(() => {
    const signals = this.signalsByAnalyst();
    return {
      all: signals.length,
      successful: signals.filter((s) => s.status === 'successful').length,
      failed: signals.filter((s) => s.status === 'failed').length,
      modified: signals.filter((s) => s.status === 'modified').length,
      canceled: signals.filter((s) => s.status === 'canceled').length,
    };
  });

  readonly filteredSignals = computed<readonly AnalystSignal[]>(() => {
    const status = this.selectedStatus();
    const signals = this.signalsByAnalyst();
    return status === 'all' ? signals : signals.filter((s) => s.status === status);
  });

  readonly selectedAnalyst = computed<VirtualAnalyst | null>(() => {
    const id = this.selectedAnalystId();
    if (id === 'all') return null;
    return this.analysts().find((a) => a.id === id) ?? null;
  });

  load(): void {
    try {
      const data = this.api.fetchAnalystsData();
      this.state.set({ status: 'success', data });
    } catch {
      this.state.set({ status: 'error', error: 'بارگذاری داده‌های آزمایشی تحلیلگران ناموفق بود.' });
    }
  }

  selectAnalyst(analystId: string): void {
    this.selectedAnalystId.set(analystId);
  }

  selectStatus(status: StatusFilter): void {
    this.selectedStatus.set(status);
  }

  resetFilters(): void {
    this.selectedAnalystId.set('all');
    this.selectedStatus.set('all');
  }
}
