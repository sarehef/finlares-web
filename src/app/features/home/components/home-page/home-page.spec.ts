import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeContent } from '../../services/home-content';
import HomePage from './home-page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [HomeContent, provideRouter([])],
    }).compileComponents();
  });

  it('should render brutalist hero with primary/secondary CTAs and Telegram placeholder', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.fl-hero')?.classList.contains('brutalist-card')).toBe(true);
    expect(el.querySelector('h1')?.textContent).toContain('FinLARES');
    expect(el.querySelector('a[href="/analysts"]')?.textContent).toContain('بازارکده سیگنال');
    expect(el.querySelector('a[href="/feed"]')?.textContent).toContain('فید و مقالات بازار');
    expect(el.querySelector('[aria-disabled="true"]')?.textContent).toContain('ربات تلگرام');
  });

  it('should render all three engine capability cards', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(el.querySelectorAll('[aria-labelledby="home-engine-title"] article').length).toBe(3);
    expect(text).toContain('JEV Verifier');
    expect(text).toContain('LLM-as-a-Judge');
  });

  it('should render active and enterprise glass channel cards without disclaimer banner', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.fl-channel-card--active.glass-card').length).toBe(3);
    expect(el.querySelectorAll('.fl-channel-card--upcoming.glass-card').length).toBe(3);
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });
});
