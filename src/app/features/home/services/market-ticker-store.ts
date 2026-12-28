import { DOCUMENT, DestroyRef, Service, inject, signal } from '@angular/core';

import { MarketTickerItem } from '../models/market-ticker.model';
import { MarketTickerApi } from './market-ticker-api';

const REFRESH_INTERVAL_MS = 6000;

/**
 * Signal-based store managing simulated live quotes, pause state, and
 * visibility-aware polling cleanup for the home page ticker section.
 */
@Service({ autoProvided: false })
export class MarketTickerStore {
  private readonly api = inject(MarketTickerApi);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = signal<readonly MarketTickerItem[]>(this.api.fetchInitial());
  readonly isPaused = signal(false);

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private started = false;

  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;

    const onVisibilityChange = (): void => {
      if (this.document.hidden) {
        this.clearTimer();
      } else if (!this.isPaused()) {
        this.startTimer();
      }
    };

    this.document.addEventListener('visibilitychange', onVisibilityChange);
    this.startTimer();

    this.destroyRef.onDestroy(() => {
      this.clearTimer();
      this.document.removeEventListener('visibilitychange', onVisibilityChange);
      this.started = false;
    });
  }

  togglePause(): void {
    const next = !this.isPaused();
    this.isPaused.set(next);
    if (next) {
      this.clearTimer();
    } else if (!this.document.hidden) {
      this.startTimer();
    }
  }

  private startTimer(): void {
    if (this.intervalId !== null) {
      return;
    }
    this.intervalId = setInterval(() => {
      this.items.set(this.api.fetchNextSnapshot());
    }, REFRESH_INTERVAL_MS);
  }

  private clearTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
