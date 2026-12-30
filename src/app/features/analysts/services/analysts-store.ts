import { Service, computed, inject, signal } from '@angular/core';

import { CartItem, CartStore } from '../../../core/services/cart-store';
import { IDLE, LoadState } from '../../../shared/models/load-state.model';
import {
  AnalystProfile,
  AnalystSignal,
  MarketplaceSignalItem,
  SignalStatus,
} from '../models/analyst.model';
import { AnalystsApi, AnalystsPayload } from './analysts-api';

export type StatusFilter = SignalStatus | 'all';

const FA_NUMBER = new Intl.NumberFormat('fa-IR');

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
  private readonly cart = inject(CartStore);

  readonly pageSize = 28;

  readonly state = signal<LoadState<AnalystsPayload, string>>(IDLE);
  readonly selectedStatus = signal<StatusFilter>('all');

  // Marketplace filters & pagination
  readonly searchQuery = signal<string>('');
  readonly selectedMarket = signal<string>('all');
  readonly minWinRate = signal<number | null>(null);
  readonly minFinlaresScore = signal<number | null>(null);
  readonly minRiskReward = signal<number | null>(null);
  readonly currentPage = signal<number>(1);

  // Client-side shopping cart (delegated to root-scoped CartStore)
  readonly cartSignalIds = computed<readonly string[]>(() =>
    this.cart
      .items()
      .filter((item) => item.kind === 'signal')
      .map((item) => item.id),
  );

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

  readonly marketplaceSignals = computed<readonly MarketplaceSignalItem[]>(() => {
    const analystMap = new Map(this.analysts().map((a) => [a.id, a]));
    const items: MarketplaceSignalItem[] = [];

    for (const sig of this.allSignals()) {
      const analyst = analystMap.get(sig.analystId);
      if (!analyst) continue;
      items.push({
        signal: sig,
        analystInitials: analyst.initials,
        analystMarkets: analyst.markets,
        analystMetrics: analyst.metrics,
      });
    }

    return items;
  });

  readonly availableMarkets = computed<readonly string[]>(() => {
    const markets = new Set<string>();
    for (const sig of this.allSignals()) {
      markets.add(sig.market);
    }
    return Array.from(markets);
  });

  readonly filteredMarketplaceSignals = computed<readonly MarketplaceSignalItem[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const market = this.selectedMarket();
    const minWin = this.minWinRate();
    const minScore = this.minFinlaresScore();
    const minRR = this.minRiskReward();

    return this.marketplaceSignals().filter((item) => {
      if (market !== 'all' && item.signal.market !== market) {
        return false;
      }
      if (minWin !== null && item.analystMetrics.winRatePercent < minWin) {
        return false;
      }
      if (minScore !== null && item.signal.finlaresScore < minScore) {
        return false;
      }
      if (minRR !== null && item.signal.riskReward < minRR) {
        return false;
      }
      if (query.length > 0) {
        // Deliberately exclude hidden symbol/symbolName from marketplace search
        // so customers cannot infer locked signal symbols prior to purchase.
        const searchable =
          `${item.signal.analystName} ${item.signal.market} ${item.signal.id}`.toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }
      return true;
    });
  });

  readonly totalFilteredCount = computed<number>(() => this.filteredMarketplaceSignals().length);

  readonly totalPages = computed<number>(() => {
    const count = this.totalFilteredCount();
    return Math.max(1, Math.ceil(count / this.pageSize));
  });

  readonly safeCurrentPage = computed<number>(() => {
    const page = this.currentPage();
    const max = this.totalPages();
    return Math.min(Math.max(1, page), max);
  });

  readonly paginatedMarketplaceSignals = computed<readonly MarketplaceSignalItem[]>(() => {
    const page = this.safeCurrentPage();
    const start = (page - 1) * this.pageSize;
    return this.filteredMarketplaceSignals().slice(start, start + this.pageSize);
  });

  readonly pageRangeStart = computed<number>(() => {
    if (this.totalFilteredCount() === 0) return 0;
    return (this.safeCurrentPage() - 1) * this.pageSize + 1;
  });

  readonly pageRangeEnd = computed<number>(() => {
    const total = this.totalFilteredCount();
    if (total === 0) return 0;
    return Math.min(this.safeCurrentPage() * this.pageSize, total);
  });

  readonly activeFilterCount = computed<number>(() => {
    let count = 0;
    if (this.searchQuery().trim().length > 0) count++;
    if (this.selectedMarket() !== 'all') count++;
    if (this.minWinRate() !== null) count++;
    if (this.minFinlaresScore() !== null) count++;
    if (this.minRiskReward() !== null) count++;
    return count;
  });

  readonly cartCount = computed<number>(() => this.cart.count());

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

  setSearchQuery(value: string): void {
    this.searchQuery.set(value);
    this.currentPage.set(1);
  }

  selectMarket(market: string): void {
    this.selectedMarket.set(market);
    this.currentPage.set(1);
  }

  setMinWinRate(value: number | null): void {
    this.minWinRate.set(value);
    this.currentPage.set(1);
  }

  setMinFinlaresScore(value: number | null): void {
    this.minFinlaresScore.set(value);
    this.currentPage.set(1);
  }

  setMinRiskReward(value: number | null): void {
    this.minRiskReward.set(value);
    this.currentPage.set(1);
  }

  setPage(page: number): void {
    const clamped = Math.min(Math.max(1, page), this.totalPages());
    this.currentPage.set(clamped);
  }

  resetMarketplaceFilters(): void {
    this.searchQuery.set('');
    this.selectedMarket.set('all');
    this.minWinRate.set(null);
    this.minFinlaresScore.set(null);
    this.minRiskReward.set(null);
    this.currentPage.set(1);
  }

  isInCart(signalId: string): boolean {
    return this.cart.has(signalId);
  }

  toggleCart(signalId: string): void {
    const signal = this.allSignals().find((s) => s.id === signalId);
    const item: CartItem = signal
      ? {
          id: signal.id,
          kind: 'signal',
          title: `سیگنال ${signal.analystName}`,
          subtitle: `${signal.market} · ${FA_NUMBER.format(signal.priceToman)} تومان`,
          meta: signal.id,
          priceToman: signal.priceToman,
        }
      : {
          id: signalId,
          kind: 'signal',
          title: `سیگنال ${signalId}`,
        };
    this.cart.toggle(item);
  }

  clearCart(): void {
    this.cart.clear();
  }
}
