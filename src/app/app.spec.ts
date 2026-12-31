import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';
import { CartStore } from './core/services/cart-store';

describe('App', () => {
  beforeEach(async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: () => false,
      }),
    });

    localStorage.removeItem('finlares-cart-items');

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the 3-column top navbar with desktop-only logo, 7 centered items including Products dropdown, and profile icon button', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const headerBrand = compiled.querySelector('header .app-header__brand');
    const headerLogo = headerBrand?.querySelector<HTMLImageElement>('img.app-header__logo-img');
    expect(headerLogo?.getAttribute('src')).toBe('assets/logo.jpeg');
    expect(headerBrand?.textContent?.trim()).toBe('');
    expect(headerBrand?.classList.contains('d-none')).toBe(true);
    expect(headerBrand?.classList.contains('d-lg-inline-flex')).toBe(true);

    const desktopItems = Array.from(
      compiled.querySelectorAll('header .fl-top-nav > li.nav-item'),
    ).map((li) => {
      const link = li.querySelector<HTMLAnchorElement>(':scope > a.nav-link');
      const toggle = li.querySelector<HTMLButtonElement>(':scope > button.fl-nav-dropdown__toggle');
      return {
        href: link?.getAttribute('href') ?? null,
        text: (link ?? toggle)?.textContent?.trim() ?? '',
        isDropdown: Boolean(toggle),
      };
    });
    expect(desktopItems).toEqual([
      { href: '/', text: 'فین‌لارس', isDropdown: false },
      { href: null, text: 'محصولات', isDropdown: true },
      { href: '/feed', text: 'نیوز فید و بلاگ', isDropdown: false },
      { href: '/catalog', text: 'آزمایشگاه محصول', isDropdown: false },
      { href: '/pricing', text: 'تعرفه‌ها', isDropdown: false },
      { href: '/about', text: 'درباره ما', isDropdown: false },
      { href: '/contact', text: 'تماس با ما', isDropdown: false },
      { href: null, text: 'سایر', isDropdown: true },
    ]);

    const productsItem = compiled.querySelector<HTMLLIElement>(
      'header .fl-top-nav > li.fl-nav-dropdown',
    )!;
    const productsToggle = productsItem.querySelector<HTMLButtonElement>(
      'button.fl-nav-dropdown__toggle',
    )!;
    expect(productsToggle.getAttribute('aria-expanded')).toBe('false');

    vi.useFakeTimers();
    try {
      const menu = productsItem.querySelector<HTMLUListElement>('.fl-nav-dropdown__menu')!;
      expect(menu.getAttribute('aria-hidden')).toBe('true');

      productsItem.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('false');
      expect(menu.getAttribute('aria-hidden')).toBe('true');

      vi.advanceTimersByTime(150);
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('true');
      expect(menu.getAttribute('aria-hidden')).toBe('false');

      // Clicking right after hover opened the menu pins it open instead of snapping shut.
      productsToggle.click();
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('true');

      // Leaving while pinned keeps it open.
      productsItem.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(250);
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('true');

      // Second click closes it cleanly.
      productsToggle.click();
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('false');
      expect(menu.getAttribute('aria-hidden')).toBe('true');

      // Fresh hover open & leave auto-closes after delay.
      productsItem.dispatchEvent(new MouseEvent('mouseenter'));
      vi.advanceTimersByTime(150);
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('true');

      const productLinks = Array.from(menu.querySelectorAll('a.nav-link')).map((a) => ({
        href: a.getAttribute('href'),
        text: a.textContent?.trim(),
      }));
      expect(productLinks).toEqual([
        { href: '/analysts', text: 'بازارکده سیگنال' },
        { href: '/portfolio', text: 'سبد هوشمند و ریسک‌سنجی' },
        { href: '/copy-trader', text: 'کپی‌تریدر' },
        { href: '/b2b', text: 'راهکارهای سازمانی' },
      ]);

      productsItem.dispatchEvent(new MouseEvent('mouseleave'));
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('true');
      expect(menu.getAttribute('aria-hidden')).toBe('false');

      vi.advanceTimersByTime(200);
      fixture.detectChanges();
      expect(productsToggle.getAttribute('aria-expanded')).toBe('false');
      expect(menu.getAttribute('aria-hidden')).toBe('true');
    } finally {
      vi.useRealTimers();
    }

    const dropdowns = compiled.querySelectorAll<HTMLLIElement>(
      'header .fl-top-nav > li.fl-nav-dropdown',
    );
    expect(dropdowns.length).toBe(2);

    const moreLinks = Array.from(dropdowns[1].querySelectorAll('.fl-nav-dropdown__menu a.nav-link')).map(
      (a) => ({
        href: a.getAttribute('href'),
        text: a.textContent?.trim(),
      }),
    );
    expect(moreLinks).toEqual([
      { href: '/terms', text: 'قوانین و مقررات' },
      { href: '/support', text: 'پشتیبانی' },
    ]);

    const cartBtn = compiled.querySelector<HTMLAnchorElement>(
      'header .app-header__end a.app-header__cart',
    );
    expect(cartBtn).toBeTruthy();
    expect(cartBtn?.getAttribute('href')).toBe('/cart');
    expect(cartBtn?.getAttribute('aria-label')).toBe('سبد خرید');
    expect(cartBtn?.getAttribute('title')).toBe('سبد خرید');
    expect(cartBtn?.querySelector('svg')).toBeTruthy();
    expect(cartBtn?.querySelector('.app-header__cart-badge')).toBeNull();

    const profileBtn = compiled.querySelector<HTMLAnchorElement>(
      'header .app-header__end a.app-header__profile',
    );
    expect(profileBtn?.getAttribute('href')).toBe('/profile');
    expect(profileBtn?.getAttribute('aria-label')).toBe('پروفایل کاربر');
    expect(profileBtn?.getAttribute('title')).toBe('پروفایل کاربر');
    expect(profileBtn?.querySelector('svg')).toBeTruthy();
    expect(compiled.querySelector('header')?.classList.contains('is-scrolled')).toBe(false);
  });

  it('should display cart badge count when items are added and clear when removed', async () => {
    const fixture = TestBed.createComponent(App);
    const cartStore = TestBed.inject(CartStore);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    cartStore.add({
      id: 'SIG-101',
      kind: 'signal',
      title: 'سیگنال آرش رادمنش',
      subtitle: 'بورس',
      meta: 'SIG-101',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const cartLink = compiled.querySelector<HTMLAnchorElement>('header a.app-header__cart')!;
    expect(cartLink.getAttribute('href')).toBe('/cart');
    const badge = cartLink.querySelector('.app-header__cart-badge');
    expect(badge?.textContent?.trim()).toBe('۱');
    expect(cartLink.getAttribute('aria-label')).toContain('۱ محصول انتخاب شده');

    cartStore.remove('SIG-101');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(cartStore.count()).toBe(0);
    expect(cartLink.querySelector('.app-header__cart-badge')).toBeNull();
  });

  it('should render the FinLARES brand inside the mobile drawer above main navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const drawer = compiled.querySelector('aside.ds-shell__sidebar');
    expect(drawer).toBeTruthy();
    const drawerBrand = drawer?.querySelector<HTMLAnchorElement>('a.fl-drawer-brand');
    const drawerLogo = drawerBrand?.querySelector<HTMLImageElement>('img.fl-drawer-brand__img');
    const drawerNav = drawer?.querySelector('app-main-nav');
    expect(drawerBrand?.getAttribute('href')).toBe('/');
    expect(drawerLogo?.getAttribute('src')).toBe('assets/logo.jpeg');
    expect(drawerBrand?.textContent?.trim()).toBe('');
    expect(drawerNav).toBeTruthy();
    expect(
      Boolean(
        drawerBrand &&
        drawerNav &&
        drawerBrand.compareDocumentPosition(drawerNav) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
  });

  it('should render a print-hidden two-row footer matching the Figma layout', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const footer = compiled.querySelector('footer');
    expect(footer?.classList.contains('d-print-none')).toBe(true);
    expect(footer?.textContent).toContain('FinLARES');
    expect(footer?.textContent).toContain('دسترسی سریع');
    expect(footer?.textContent).toContain('راهنمایی و آموزش');
    expect(footer?.textContent).toContain('اکوسیستم و همراهان');
    expect(footer?.textContent).toContain('ارتباط با ما');
    expect(footer?.textContent).not.toContain('همکاران تجاری');
    expect(footer?.textContent).not.toContain('شبکه‌های اجتماعی');
    expect(footer?.textContent).toContain('تمامی حقوق محفوظ است');

    const navLinks = Array.from(
      footer?.querySelectorAll<HTMLAnchorElement>('.fl-footer__links a.fl-footer__link') ?? [],
    ).map((a) => ({
      href: a.getAttribute('href'),
      text: a.textContent?.trim(),
    }));
    expect(navLinks).toEqual([
      { href: '/pricing', text: 'خرید اشتراک' },
      { href: '/about', text: 'درباره ما' },
      { href: '/support', text: 'پشتیبانی' },
      { href: '/terms', text: 'قوانین و مقررات' },
      { href: '/feed', text: 'نیوز فید و بلاگ' },
      { href: '/support', text: 'سؤالات متداول' },
      { href: '/risk-assessment', text: 'از کجا شروع بکنم؟' },
    ]);

    const partners = Array.from(
      footer?.querySelectorAll('.fl-partner-list .fl-partner-badge') ?? [],
    ).map((el) => el.textContent?.trim());
    expect(partners).toEqual(['همراه اول', 'کوئرا', 'کرسی']);

    expect(footer?.querySelector('a[href="mailto:support@finlares.ir"]')).toBeTruthy();
    expect(footer?.querySelector('a[href="mailto:b2b@finlares.ir"]')).toBeTruthy();
    expect(footer?.textContent).toContain('تهران، ایران');
    expect(footer?.querySelector('a[href="tel:+982112345678"]')).toBeNull();

    const socialLinks = Array.from(
      footer?.querySelectorAll<HTMLAnchorElement>('.fl-social-list a.fl-social-link') ?? [],
    ).map((a) => ({
      ariaLabel: a.getAttribute('aria-label'),
      target: a.getAttribute('target'),
      social: a.getAttribute('data-social'),
      hasSvg: Boolean(a.querySelector('svg')),
    }));
    expect(socialLinks).toEqual([
      { ariaLabel: 'اینستاگرام', target: '_blank', social: 'instagram', hasSvg: true },
      { ariaLabel: 'توییتر', target: '_blank', social: 'twitter', hasSvg: true },
      { ariaLabel: 'لینکدین', target: '_blank', social: 'linkedin', hasSvg: true },
      { ariaLabel: 'تلگرام', target: '_blank', social: 'telegram', hasSvg: true },
    ]);
  });
});
