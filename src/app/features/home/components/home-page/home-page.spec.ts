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

  it('should render hero headline, primary/secondary CTAs, and Telegram placeholder', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('FinLARES');
    expect(el.querySelector('a[href="/risk-assessment"]')?.textContent).toContain('شروع سنجش ریسک');
    expect(el.querySelector('a[href="/analysts"]')?.textContent).toContain('مشاهده تحلیلگران مجازی');
    expect(el.querySelector('[aria-disabled="true"]')?.textContent).toContain('ورود به ربات تلگرام');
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

  it('should distinguish active MVP channels from upcoming Phase 3-4 channels', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.fl-channel-card--active').length).toBe(3);
    expect(el.querySelectorAll('.fl-channel-card--upcoming').length).toBe(3);
  });

  it('should display the regulatory disclaimer banner', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const banner = (fixture.nativeElement as HTMLElement).querySelector('app-disclaimer-banner');

    expect(banner?.textContent).toContain('مشاور سرمایه‌گذاری دارای مجوز');
    expect(banner?.textContent).toContain('توصیه خرید یا فروش رمزارز');
  });
});
