import { Component, ElementRef, OnInit, computed, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { AnalystsStore } from '../../services/analysts-store';
import { SignalCard } from '../signal-card/signal-card';

interface ThresholdOption {
  readonly value: number | null;
  readonly label: string;
}

type PaginationToken = number | 'ellipsis-start' | 'ellipsis-end';

/** Signal Marketplace page (`/analysts`): Figma-aligned search, filters, 28-card paginated grid, and cart toggle. */
@Component({
  selector: 'app-analysts-page',
  imports: [RouterLink, SignalCard, EmptyState, FaNumberPipe],
  templateUrl: './analysts-page.html',
  styleUrl: './analysts-page.scss',
})
export default class AnalystsPage implements OnInit {
  protected readonly store = inject(AnalystsStore);
  private readonly gridSection = viewChild<ElementRef<HTMLElement>>('signalsGridSection');

  protected readonly winRateOptions: readonly ThresholdOption[] = [
    { value: null, label: 'همه' },
    { value: 60, label: '۶۰٪ و بالاتر' },
    { value: 70, label: '۷۰٪ و بالاتر' },
    { value: 80, label: '۸۰٪ و بالاتر' },
  ];

  protected readonly scoreOptions: readonly ThresholdOption[] = [
    { value: null, label: 'همه' },
    { value: 65, label: '۶۵ و بالاتر' },
    { value: 75, label: '۷۵ و بالاتر' },
    { value: 85, label: '۸۵ و بالاتر' },
  ];

  protected readonly riskRewardOptions: readonly ThresholdOption[] = [
    { value: null, label: 'همه' },
    { value: 1.5, label: '۱٫۵ و بالاتر' },
    { value: 2, label: '۲٫۰ و بالاتر' },
    { value: 2.5, label: '۲٫۵ و بالاتر' },
    { value: 3, label: '۳٫۰ و بالاتر' },
  ];

  protected readonly paginationTokens = computed<readonly PaginationToken[]>(() => {
    const total = this.store.totalPages();
    const current = this.store.safeCurrentPage();

    if (total <= 7) {
      return Array.from({ length: total }, (_, idx) => idx + 1);
    }

    const tokens: PaginationToken[] = [1];
    const windowStart = Math.max(2, current - 1);
    const windowEnd = Math.min(total - 1, current + 1);

    if (windowStart > 2) {
      tokens.push('ellipsis-start');
    }
    for (let p = windowStart; p <= windowEnd; p++) {
      tokens.push(p);
    }
    if (windowEnd < total - 1) {
      tokens.push('ellipsis-end');
    }
    tokens.push(total);
    return tokens;
  });

  ngOnInit(): void {
    this.store.load();
  }

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.store.setSearchQuery(value);
  }

  protected onWinRateChange(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.store.setMinWinRate(raw === '' ? null : Number(raw));
  }

  protected onScoreChange(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.store.setMinFinlaresScore(raw === '' ? null : Number(raw));
  }

  protected onRiskRewardChange(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.store.setMinRiskReward(raw === '' ? null : Number(raw));
  }

  protected goToPage(page: number): void {
    if (page < 1 || page > this.store.totalPages() || page === this.store.safeCurrentPage()) {
      return;
    }
    this.store.setPage(page);

    const target = this.gridSection()?.nativeElement;
    if (target && typeof target.scrollIntoView === 'function') {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }
}
