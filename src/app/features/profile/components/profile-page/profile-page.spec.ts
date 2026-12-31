import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { ProfileStore } from '../../services/profile-store';
import ProfilePage from './profile-page';

describe('ProfilePage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProfilePage],
      providers: [ProfileStore, RiskProfileStore, CartStore, provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render investor overview with active plan, portfolio preview, and investor-only shortcuts (no B2B link)', async () => {
    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(text).toContain('نمای کلی سرمایه‌گذاری');
    expect(text).toContain('اشتراک پایه');
    expect(text).toContain('پیش‌نمایش ترکیب سبد هوشمند');
    expect(el.querySelector('a[href="/portfolio"]')).toBeTruthy();
    expect(el.querySelector('a[href="/risk-assessment"]')).toBeTruthy();
    expect(el.querySelector('a[href="/analysts"]')).toBeTruthy();
    expect(el.querySelector('a[href="/profile/subscription"]')).toBeTruthy();
    expect(el.querySelector('a[href="/b2b"]')).toBeNull();
  });

  it('should switch to analyst overview with qualification gates, copy-trader readiness, and studio CTA', async () => {
    const store = TestBed.inject(ProfileStore);
    store.setRole('analyst');

    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(text).toContain('نمای کلی تحلیلگر');
    expect(text).toContain('وضعیت احراز حدنصاب فروش سیگنال');
    expect(text).toContain('تاییدشده برای فروش در بازارکده');
    expect(text).toContain('توزیع وضعیت سیگنال‌ها');
    expect(el.querySelector('a[href="/profile/analyst-studio"]')).toBeTruthy();
    expect(el.querySelector('a[href="/copy-trader"]')).toBeTruthy();
  });
});
