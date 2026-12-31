import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { PricingData } from '../../services/pricing-data';
import PricingPage from './pricing-page';

describe('PricingPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [PricingPage],
      providers: [provideRouter([]), PricingData, CartStore],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render introduction, 3 subscription plans, 3 commercial channels, and comparison table without preview badge or legal block', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('تعرفه و مدل‌های تجاری');

    const topologyImg = compiled.querySelector<HTMLImageElement>('img.fl-pricing__topology-img');
    expect(topologyImg?.getAttribute('src')).toBe('assets/images/pricing-engine-topology.svg');
    expect(compiled.querySelector('.fl-pricing__topology-frame')).toBeNull();
    expect(compiled.querySelector('.fl-pricing__diagram-caption')).toBeNull();
    expect(compiled.textContent).not.toContain('۴ کانال تجاری');

    const subCards = compiled.querySelectorAll('.fl-pricing-card--sub');
    expect(subCards.length).toBe(3);
    expect(compiled.textContent).toContain('۶۹۰٬۰۰۰');
    expect(compiled.textContent).toContain('۱٬۸۶۰٬۰۰۰');
    expect(compiled.textContent).toContain('۳٬۵۰۰٬۰۰۰');
    expect(compiled.querySelector('.fl-pricing-card--featured')).toBeTruthy();
    expect(compiled.querySelector('.fl-pricing-card--recommended')).toBeTruthy();
    expect(subCards[1].textContent).toContain('۱۰٪ تخفیف');
    expect(subCards[1].textContent).toContain('پیشنهاد شده');
    expect(subCards[2].textContent).toContain('۱۵٪ تخفیف');
    expect(subCards[2].textContent).toContain('اقتصادی‌ترین');
    expect(subCards[2].querySelectorAll('.fl-pricing-card__badges .fl-pricing-badge').length).toBe(2);
    expect(compiled.querySelector('.fl-pricing-cta--primary')).toBeNull();

    const channelCards = compiled.querySelectorAll('.fl-pricing-card--channel');
    expect(channelCards.length).toBe(3);
    expect(compiled.textContent).toContain('بازارگاه سیگنال‌های مالی');
    expect(compiled.textContent).toContain('رابط برنامه‌نویسی هوش مالی');
    expect(compiled.textContent).toContain('راهکارهای اختصاصی هوش مالی');

    const rows = compiled.querySelectorAll('table.fl-pricing-table tbody tr');
    expect(rows.length).toBe(4);

    expect(compiled.textContent).not.toContain('نسخه نمایشی — بر اساس بیزینس پلن');
    expect(compiled.textContent).not.toContain('ملاحظات حقوقی و اعتبارسنجی بازار');
    expect(compiled.querySelector('.fl-pricing-legal')).toBeNull();
  });

  it('should link CTAs to risk-assessment, analysts, and b2b routes', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const subLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('.fl-pricing-card--sub a'),
    ).map((a) => a.getAttribute('href'));
    expect(subLinks).toEqual(['/risk-assessment', '/risk-assessment', '/risk-assessment']);

    const channelLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('.fl-pricing-card--channel a'),
    ).map((a) => a.getAttribute('href'));
    expect(channelLinks).toEqual(['/analysts', '/b2b', '/b2b']);
  });

  it('should render the active FinLARES services and channels section', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.fl-channel-card--active').length).toBe(3);
    expect(compiled.textContent).toContain('B2C Signal Marketplace');
    expect(compiled.textContent).toContain('B2C Subscription-Based Investment Intelligence');
  });

  it('should add and remove a subscription plan in the cart store when clicked', async () => {
    const cart = TestBed.inject(CartStore);
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const addButtons = compiled.querySelectorAll<HTMLButtonElement>('.fl-pricing-card--sub button');
    expect(addButtons.length).toBe(3);
    expect(cart.count()).toBe(0);

    addButtons[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(1);
    expect(cart.has('sub-monthly')).toBe(true);
    expect(addButtons[0].textContent).toContain('در سبد خرید');

    addButtons[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(0);
    expect(addButtons[0].textContent).toContain('افزودن به سبد خرید');
  });
});

