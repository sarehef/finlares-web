import { TestBed } from '@angular/core/testing';

import {
  buildSparklinePoints,
  toMarketTickerItem,
} from '../../models/market-ticker.model';
import { MarketTickerApi } from '../../services/market-ticker-api';
import { MarketTickerStore } from '../../services/market-ticker-store';
import { LivePriceSection } from './live-price-section';

describe('LivePriceSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LivePriceSection],
      providers: [MarketTickerApi, MarketTickerStore],
    }).compileComponents();
  });

  it('maps DTO trend directions and sparkline points safely', () => {
    const base = {
      id: 'test',
      symbol: 'TEST',
      name: 'تست',
      monogram: 'T',
      is_latin: true,
      market: 'crypto' as const,
      price: 100,
      decimals: 2,
      updated_at_iso: '2026-12-28T12:00:00Z',
    };

    expect(toMarketTickerItem({ ...base, change_pct_24h: 1.5, sparkline: [1, 2, 3] }).trend).toBe('up');
    expect(toMarketTickerItem({ ...base, change_pct_24h: -0.5, sparkline: [3, 2, 1] }).trend).toBe('down');
    expect(toMarketTickerItem({ ...base, change_pct_24h: 0, sparkline: [5, 5, 5] }).trend).toBe('flat');

    expect(buildSparklinePoints([])).toBe('');
    expect(buildSparklinePoints([10], 88, 28)).toBe('0,14.00 88,14.00');
    expect(buildSparklinePoints([10, 10], 88, 28)).toBe('0.00,14.00 88.00,14.00');
  });

  it('renders header, wave overlay, and two marquee tracks without pause/footer chrome', async () => {
    const fixture = TestBed.createComponent(LivePriceSection);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('#live-prices-title')?.textContent?.trim()).toBe('نمای زنده قیمت بازارها');
    expect(el.querySelector('.fl-ticker-band__bg')?.getAttribute('src')).toBe('assets/ticker-waves.png');
    expect(el.querySelectorAll('.fl-ticker-marquee__group').length).toBe(2);
    expect(el.querySelectorAll('.fl-ticker-marquee__group')[1]?.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelector('.fl-ticker-pause')).toBeNull();
    expect(el.querySelector('.fl-ticker-band__foot')).toBeNull();
    expect(el.querySelector('.fl-ticker-band__disclaimer-btn')).toBeNull();

    const numericTexts = Array.from(
      el.querySelectorAll('.fl-quote__price, .fl-quote__change'),
    ).map((node) => node.textContent ?? '');
    expect(numericTexts.length).toBeGreaterThan(0);
    for (const text of numericTexts) {
      expect(text).not.toMatch(/[0-9]/);
    }
  });
});
