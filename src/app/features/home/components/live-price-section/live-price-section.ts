import { NgTemplateOutlet } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';

import { MarketTickerItem } from '../../models/market-ticker.model';
import { MarketTickerStore } from '../../services/market-ticker-store';

/**
 * Full-bleed dark live market prices band matching the FinLARES theme.
 */
@Component({
  selector: 'app-live-price-section',
  imports: [NgTemplateOutlet],
  templateUrl: './live-price-section.html',
  styleUrl: './live-price-section.scss',
})
export class LivePriceSection {
  protected readonly store = inject(MarketTickerStore);
  protected readonly items = this.store.items;

  private readonly faPriceFormatters = new Map<number, Intl.NumberFormat>();
  private readonly faPctFormatter = new Intl.NumberFormat('fa-IR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  constructor() {
    afterNextRender(() => {
      this.store.start();
    });
  }

  protected formatPrice(item: MarketTickerItem): string {
    let formatter = this.faPriceFormatters.get(item.decimals);
    if (!formatter) {
      formatter = new Intl.NumberFormat('fa-IR', {
        minimumFractionDigits: item.decimals,
        maximumFractionDigits: item.decimals,
      });
      this.faPriceFormatters.set(item.decimals, formatter);
    }
    return formatter.format(item.price);
  }

  protected formatChange(item: MarketTickerItem): string {
    const absValue = Math.abs(item.changePct24h);
    const sign = item.changePct24h > 0 ? '+' : item.changePct24h < 0 ? '-' : '';
    return `${sign}${this.faPctFormatter.format(absValue)}٪`;
  }
}
