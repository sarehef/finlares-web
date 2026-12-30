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

  it('should render investor overview links to portfolio, risk-assessment, and b2b', async () => {
    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('نمای کلی حساب');
    expect(el.querySelector('a[href="/portfolio"]')).toBeTruthy();
    expect(el.querySelector('a[href="/risk-assessment"]')).toBeTruthy();
    expect(el.querySelector('a[href="/b2b"]')).toBeTruthy();
  });

  it('should switch to analyst overview dashboard when role is analyst', async () => {
    const store = TestBed.inject(ProfileStore);
    store.setRole('analyst');

    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('نمای کلی تحلیلگر');
    expect(el.querySelector('a[href="/profile/analyst-studio"]')).toBeTruthy();
    expect(el.textContent).toContain('توزیع وضعیت سیگنال‌ها');
  });
});
