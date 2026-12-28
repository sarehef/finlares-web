import { NgTemplateOutlet } from '@angular/common';
import { Component, afterNextRender, inject } from '@angular/core';

import {
  MarketTickerItem,
  SPARKLINE_HEIGHT,
  SPARKLINE_WIDTH,
} from '../../models/market-ticker.model';
import { MarketTickerStore } from '../../services/market-ticker-store';

/**
 * Full-bleed light paper-textured live market prices band matching the Figma
 * design (`FinLARES · نمای زنده قیمت بازارها`).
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

  protected readonly sparkWidth = SPARKLINE_WIDTH;
  protected readonly sparkHeight = SPARKLINE_HEIGHT;
  protected readonly sparkViewBox = `0 0 ${SPARKLINE_WIDTH} ${SPARKLINE_HEIGHT}`;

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
