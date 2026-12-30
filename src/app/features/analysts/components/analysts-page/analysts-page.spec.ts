import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { AnalystsApi } from '../../services/analysts-api';
import { AnalystsStore } from '../../services/analysts-store';
import AnalystsPage from './analysts-page';

describe('AnalystsPage (Signal Marketplace)', () => {
  beforeEach(async () => {
    localStorage.removeItem('finlares-cart-items');

    await TestBed.configureTestingModule({
      imports: [AnalystsPage],
      providers: [AnalystsApi, AnalystsStore, provideRouter([])],
    }).compileComponents();
  });

  it('should remove eyebrow and KPI summary bar, and display 28 signal cards on page 1 out of 100', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(text).not.toContain('SIGNAL MARKETPLACE');
    expect(text).not.toContain('نماد پس از خرید');
    expect(el.querySelector('h1')?.classList.contains('ds-type-h1')).toBe(true);
    expect(el.querySelector('h1')?.textContent).toContain('بازارکده سیگنال');
    expect(text).not.toContain('تعداد تحلیلگران');
    expect(text).not.toContain('میانگین موفقیت');
    expect(el.querySelectorAll('app-signal-card').length).toBe(28);
    expect(el.querySelector('nav[aria-label="صفحه‌بندی سیگنال‌ها"]')).not.toBeNull();
  });

  it('should hide symbol names on signal cards and use BTC/ETH without -IDX in API data', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    const api = TestBed.inject(AnalystsApi);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const cardsText = Array.from(el.querySelectorAll('app-signal-card'))
      .map((card) => card.textContent ?? '')
      .join(' ');

    expect(cardsText).not.toContain('فولاد');
    expect(cardsText).not.toContain('خودرو');
    expect(cardsText).not.toContain('فملی');
    expect(cardsText).not.toContain('XAUUSD');
    expect(cardsText).not.toContain('BTC');
    expect(cardsText).not.toContain('ETH');

    const symbols = api.fetchAnalystsData().signals.map((s) => s.symbol);
    expect(symbols).toContain('BTC');
    expect(symbols).toContain('ETH');
    expect(symbols).not.toContain('BTC-IDX');
    expect(symbols).not.toContain('ETH-IDX');
  });

  it('should render 2x2 tinted metric boxes (TP, SL, R/R, FinLARES Score), dividers, analyst metrics, and market pill', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const firstCard = fixture.nativeElement.querySelector('app-signal-card') as HTMLElement;
    const text = firstCard.textContent ?? '';

    expect(text).toContain('TP');
    expect(text).toContain('SL');
    expect(text).toContain('R/R');
    expect(text).toContain('FinLARES Score');
    expect(text).toContain('/۱۰۰');
    expect(text).toContain('نرخ موفقیت');
    expect(text).toContain('کل سیگنال‌ها');
    expect(text).toContain('حداکثر افت');
    expect(firstCard.querySelector('.fl-metric-box__value--tp')).not.toBeNull();
    expect(firstCard.querySelector('.fl-metric-box__value--sl')).not.toBeNull();
    expect(firstCard.querySelector('.fl-market-pill')).not.toBeNull();
    expect(firstCard.querySelector('.fl-signal-price')?.textContent).toContain('تومان');
  });

  it('should toggle signals in the shared CartStore via the plus button without leaking symbols', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    const cartStore = TestBed.inject(CartStore);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const firstCartBtn = el.querySelector<HTMLButtonElement>('.fl-cart-btn')!;
    expect(firstCartBtn.getAttribute('aria-pressed')).toBe('false');
    expect(cartStore.count()).toBe(0);

    firstCartBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(firstCartBtn.getAttribute('aria-pressed')).toBe('true');
    expect(el.textContent).toContain('سبد خرید');
    expect(cartStore.count()).toBe(1);
    const addedItem = cartStore.items()[0];
    expect(addedItem.kind).toBe('signal');
    expect(addedItem.priceToman).toBeGreaterThan(0);
    expect(addedItem.subtitle).toContain('تومان');
    expect(addedItem.title).not.toContain('فولاد');
    expect(addedItem.title).not.toContain('BTC');
  });

  it('should paginate to page 4 showing the remaining 16 signals', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    const store = TestBed.inject(AnalystsStore);
    await fixture.whenStable();

    expect(store.totalFilteredCount()).toBe(100);
    expect(store.totalPages()).toBe(4);

    store.setPage(4);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('app-signal-card').length).toBe(16);
  });

  it('should filter by market pill, search by analyst name without leaking symbols, and reset to page 1', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    const store = TestBed.inject(AnalystsStore);
    await fixture.whenStable();

    store.setPage(3);
    store.selectMarket('فرابورس');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(store.safeCurrentPage()).toBe(1);
    expect(store.totalFilteredCount()).toBeGreaterThan(0);

    store.resetMarketplaceFilters();
    store.setSearchQuery('فولاد');
    fixture.detectChanges();
    await fixture.whenStable();

    // Hidden symbol name must not match search
    expect(store.totalFilteredCount()).toBe(0);
    expect(fixture.nativeElement.querySelector('app-empty-state')).not.toBeNull();

    store.setSearchQuery('آرش رادمنش');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(store.totalFilteredCount()).toBeGreaterThan(0);
  });
});
