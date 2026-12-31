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

  it('should render 3 unified tier comparison cards with inline 1/3/6-month buttons and 3 clean offering cards without active services or English eyebrow spans', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const text = compiled.textContent ?? '';

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('تعرفه‌ها و پلن‌های دسترسی');

    const topologyImg = compiled.querySelector<HTMLImageElement>('img.fl-pricing__topology-img');
    expect(topologyImg?.getAttribute('src')).toBe('assets/images/pricing-engine-topology.svg');

    // No internal business-plan jargon, English eyebrows, or removed sections
    expect(text).not.toContain('C2B');
    expect(text).not.toContain('کانال تجاری');
    expect(text).not.toContain('EXPLORE PLATFORM');
    expect(text).not.toContain('MARKETPLACE & ENTERPRISE');
    expect(text).not.toContain('PLAN COMPARISON');
    expect(text).not.toContain('FINLARES / PRICING');
    expect(text).not.toContain('سرویس‌های فعال در');
    expect(compiled.querySelectorAll('.fl-channel-card--active').length).toBe(0);
    expect(compiled.querySelector('table.fl-pricing-table')).toBeNull();

    // 3 unified tier cards each showing 7 check/cross comparison items and 3 duration buttons
    const subCards = compiled.querySelectorAll('.fl-pricing-card--sub');
    expect(subCards.length).toBe(3);
    expect(text).toContain('پایه');
    expect(text).toContain('حرفه‌ای');
    expect(text).toContain('پلاتینیوم');
    expect(subCards[0].querySelectorAll('.fl-tier-checklist__item').length).toBe(7);
    expect(subCards[0].querySelectorAll('.fl-tier-checklist__item.is-included').length).toBe(2);
    expect(subCards[0].querySelectorAll('.fl-tier-checklist__item.is-excluded').length).toBe(5);
    expect(subCards[1].querySelectorAll('.fl-tier-checklist__item.is-included').length).toBe(4);
    expect(subCards[2].querySelectorAll('.fl-tier-checklist__item.is-included').length).toBe(7);
    expect(subCards[0].querySelectorAll('.fl-cycle-btn').length).toBe(3);
    expect(subCards[0].textContent).toContain('۶۹۰٬۰۰۰');
    expect(subCards[0].textContent).toContain('۱٬۸۶۰٬۰۰۰');
    expect(subCards[0].textContent).toContain('۳٬۵۲۰٬۰۰۰');
    expect(compiled.querySelector('.fl-pricing-card--recommended')).toBeTruthy();
    expect(compiled.querySelector('.fl-pricing-card--featured')).toBeTruthy();

    // 3 flexible/enterprise offering cards without cluttered status tags and with updated API CTA & کرسی spelling
    const offeringCards = compiled.querySelectorAll('.fl-pricing-card--channel');
    expect(offeringCards.length).toBe(3);
    expect(text).toContain('خرید تکی سیگنال');
    expect(text).toContain('API هوش مالی بر پایه توکن');
    expect(text).toContain('پلاگین کپی‌تریدینگ سازمانی');
    expect(text).toContain('درخواست دمو و استعلام');
    expect(text).toContain('کرسی');
    expect(text).not.toContain('کورسی');
    expect(offeringCards[0].querySelector('.fl-pricing-badge--neutral')).toBeNull();
  });

  it('should link offering CTAs to analysts and b2b routes', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const offeringLinks = Array.from(
      compiled.querySelectorAll<HTMLAnchorElement>('.fl-pricing-card--channel a'),
    ).map((a) => ({ href: a.getAttribute('href'), text: a.textContent?.trim() }));
    expect(offeringLinks).toEqual([
      { href: '/analysts', text: 'ورود به بازارکده سیگنال' },
      { href: '/b2b', text: 'درخواست دمو و استعلام' },
      { href: '/b2b', text: 'درخواست دمو و همکاری' },
    ]);
  });

  it('should add and remove any tier+duration directly in the cart store when clicking its duration button', async () => {
    const cart = TestBed.inject(CartStore);
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const basicMonthlyBtn = compiled.querySelector<HTMLButtonElement>(
      '.fl-cycle-btn[data-tier="basic"][data-cycle="monthly"]',
    )!;
    const proQuarterlyBtn = compiled.querySelector<HTMLButtonElement>(
      '.fl-cycle-btn[data-tier="pro"][data-cycle="quarterly"]',
    )!;

    expect(cart.count()).toBe(0);

    basicMonthlyBtn.click();
    proQuarterlyBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(2);
    expect(cart.has('sub-basic-monthly')).toBe(true);
    expect(cart.has('sub-pro-quarterly')).toBe(true);
    expect(basicMonthlyBtn.textContent).toContain('در سبد خرید');
    expect(proQuarterlyBtn.textContent).toContain('در سبد خرید');

    basicMonthlyBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(1);
    expect(cart.has('sub-basic-monthly')).toBe(false);
  });
});
