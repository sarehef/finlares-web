import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeContent } from '../../services/home-content';
import { MarketTickerApi } from '../../services/market-ticker-api';
import { MarketTickerStore } from '../../services/market-ticker-store';
import HomePage from './home-page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [HomeContent, MarketTickerApi, MarketTickerStore, provideRouter([])],
    }).compileComponents();
  });

  it('should render the two-column Yin-Yang Fin|LARES hero banner and the audited signal ledger preview', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const hero = el.querySelector('.fl-hero');
    expect(hero?.classList.contains('fl-hero--fullbleed')).toBe(true);
    expect(hero?.classList.contains('banner')).toBe(true);
    expect(hero?.classList.contains('d-print-none')).toBe(true);

    const panels = el.querySelectorAll('.fl-hero__panel');
    expect(panels.length).toBe(2);
    expect(panels[0]?.classList.contains('fl-hero__panel--light')).toBe(true);
    expect(panels[0]?.textContent?.trim()).toBe('Fin');
    expect(panels[1]?.classList.contains('fl-hero__panel--dark')).toBe(true);
    expect(panels[1]?.textContent?.trim()).toBe('LARES');

    const bgImg = hero?.querySelector('.fl-hero__bg-img') as HTMLImageElement | null;
    expect(bgImg?.getAttribute('src')).toBe('assets/images/hero/h6-slide2-background-100x50.jpg');
    expect(bgImg?.getAttribute('fetchpriority')).toBe('high');

    expect(hero?.querySelectorAll('.fl-hero__stage .fl-hero__item').length).toBe(5);
    expect(hero?.querySelectorAll('.fl-hero__stage img').length).toBe(4);
    expect(hero?.innerHTML).not.toContain('hero-crypto-laptop');
    expect(hero?.innerHTML).not.toContain('Crypto-Coin-and-Wallet');

    const intro = el.querySelector('.fl-intro');
    expect(intro?.textContent).not.toContain('تحلیلگران مجازی');
    expect(intro?.querySelectorAll('a.btn').length).toBe(2);
    expect(intro?.querySelectorAll('.fl-ledger-preview__row').length).toBe(3);
  });

  it('should render all three engine capability stages', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(el.querySelectorAll('[aria-labelledby="home-engine-title"] article').length).toBe(3);
    expect(text).toContain('Financial Intelligence Engine');
    expect(text).toContain('Step-Level Reasoning Intervention');
    expect(text).toContain('JEV Verifier');
    expect(text).toContain('Multi-Agent Deliberation');
    expect(text).toContain('LLM-as-a-Judge');
    expect(text).toContain('Take Profit');
    expect(text).toContain('Stop Loss');
  });

  it('should render active and enterprise channel sections without disclaimer banner', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(el.querySelectorAll('.fl-channel-card--active.fl-glass-card').length).toBe(3);
    expect(el.querySelectorAll('.fl-channel-card--upcoming.fl-glass-card').length).toBe(3);
    expect(text).toContain('B2C Subscription-Based Investment Intelligence');
    expect(text).toContain('B2C Signal Marketplace');
    expect(text).toContain('B2B Financial Intelligence API');
    expect(text).toContain('Customized Financial Intelligence Solutions');
    expect(text).toContain('Fit Score');
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });
});
