import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import CartPage from './cart-page';

describe('CartPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [CartPage],
      providers: [CartStore, provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should show empty state with a link to analysts marketplace when cart is empty', async () => {
    const fixture = TestBed.createComponent(CartPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('سبد خرید شما خالی است');
    expect(el.querySelector('a[href="/analysts"]')).toBeTruthy();
  });

  it('should list cart items, allow removing one, and allow clearing the cart', async () => {
    const cart = TestBed.inject(CartStore);
    cart.add({
      id: 'SIG-101',
      kind: 'signal',
      title: 'سیگنال آرش رادمنش',
      subtitle: 'بورس',
      meta: 'SIG-101',
      priceToman: 150_000,
    });
    cart.add({
      id: 'SIG-102',
      kind: 'signal',
      title: 'سیگنال نیلوفر کریمی',
      subtitle: 'طلا',
      meta: 'SIG-102',
      priceToman: 200_000,
    });

    const fixture = TestBed.createComponent(CartPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('header')?.classList.contains('fl-brutalist-card')).toBe(false);
    expect(el.querySelectorAll('.fl-cart-row').length).toBe(2);
    expect(el.textContent).toContain('سیگنال آرش رادمنش');
    expect(el.textContent).toContain('سیگنال نیلوفر کریمی');
    expect(el.textContent).toContain('جمع کل');
    expect(el.textContent).toContain('۳۵۰٬۰۰۰');

    const paymentBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
      b.textContent?.includes('انتقال به صفحه پرداخت'),
    );
    expect(paymentBtn).toBeTruthy();
    paymentBtn!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('[role="status"]')?.textContent).toContain('درگاه پرداخت');

    const removeButtons = el.querySelectorAll<HTMLButtonElement>('.fl-cart-remove-btn');
    removeButtons[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(1);
    expect(el.querySelectorAll('.fl-cart-row').length).toBe(1);

    const clearBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
      b.textContent?.includes('خالی کردن سبد'),
    );
    expect(clearBtn).toBeTruthy();
    clearBtn!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cart.count()).toBe(0);
    expect(el.textContent).toContain('سبد خرید شما خالی است');
  });
});
