import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MarketTickerApi } from '../../services/market-ticker-api';
import { MarketTickerStore } from '../../services/market-ticker-store';
import HomePage from './home-page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [MarketTickerApi, MarketTickerStore, provideRouter([])],
    }).compileComponents();
  });

  it('should render only the hero banner and live market price section on the home page', async () => {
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

    expect(hero?.querySelectorAll('.fl-hero__stage .fl-hero__item').length).toBe(4);
    expect(hero?.querySelectorAll('.fl-hero__stage img').length).toBe(4);
    expect(el.querySelector('app-live-price-section')).not.toBeNull();

    expect(el.querySelector('.fl-intro')).toBeNull();
    expect(el.querySelector('.fl-pipeline')).toBeNull();
    expect(el.querySelector('.fl-channel-card--active')).toBeNull();
    expect(el.querySelector('.fl-channel-card--upcoming')).toBeNull();
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });
});
