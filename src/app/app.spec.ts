import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });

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

  it('should render the 3-column top navbar with desktop-only logo, 5 centered links, and profile icon button', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const headerBrand = compiled.querySelector('header .app-header__brand');
    expect(headerBrand?.textContent).toContain('FinLARES');
    expect(headerBrand?.classList.contains('d-none')).toBe(true);
    expect(headerBrand?.classList.contains('d-lg-inline-flex')).toBe(true);

    const desktopLinks = Array.from(
      compiled.querySelectorAll('header .fl-top-nav a.nav-link'),
    ).map((a) => ({
      href: a.getAttribute('href'),
      text: a.textContent?.trim(),
    }));
    expect(desktopLinks).toEqual([
      { href: '/', text: 'خانه' },
      { href: '/analysts', text: 'بازارکده سیگنال' },
      { href: '/feed', text: 'فید و مقالات' },
      { href: '/about', text: 'درباره ما' },
      { href: '/contact', text: 'تماس با ما' },
    ]);

    const profileBtn = compiled.querySelector<HTMLAnchorElement>(
      'header .app-header__end a.app-header__profile',
    );
    expect(profileBtn?.getAttribute('href')).toBe('/profile');
    expect(profileBtn?.getAttribute('aria-label')).toBe('پروفایل کاربر');
    expect(profileBtn?.getAttribute('title')).toBe('پروفایل کاربر');
    expect(profileBtn?.textContent?.trim()).toBe('account_circle');
    expect(compiled.querySelector('header')?.classList.contains('is-scrolled')).toBe(false);
  });

  it('should render the FinLARES brand inside the mobile drawer above main navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const drawer = compiled.querySelector('aside.ds-shell__sidebar');
    expect(drawer).toBeTruthy();
    const drawerBrand = drawer?.querySelector<HTMLAnchorElement>('a.fl-drawer-brand');
    const drawerNav = drawer?.querySelector('app-main-nav');
    expect(drawerBrand?.getAttribute('href')).toBe('/');
    expect(drawerBrand?.textContent).toContain('FinLARES');
    expect(drawerNav).toBeTruthy();
    expect(
      Boolean(
        drawerBrand &&
          drawerNav &&
          drawerBrand.compareDocumentPosition(drawerNav) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
  });

  it('should render a 2-column footer with social links using Material Symbols and no repeated nav links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const footer = compiled.querySelector('footer');
    expect(footer?.textContent).toContain('FinLARES');
    expect(footer?.textContent).toContain('شبکه‌های اجتماعی');
    expect(footer?.textContent).toContain('تمامی حقوق محفوظ است');

    for (const repeatedRoute of ['/analysts', '/feed', '/about', '/contact', '/profile']) {
      expect(footer?.querySelector(`a[href="${repeatedRoute}"]`)).toBeNull();
    }

    const socialLinks = Array.from(
      footer?.querySelectorAll<HTMLAnchorElement>('a.fl-social-link') ?? [],
    ).map((a) => ({
      href: a.getAttribute('href'),
      ariaLabel: a.getAttribute('aria-label'),
      icon: a.querySelector('.material-symbols-outlined')?.textContent?.trim(),
    }));
    expect(socialLinks).toEqual([
      { href: '#', ariaLabel: 'تلگرام', icon: 'send' },
      { href: '#', ariaLabel: 'وب‌سایت', icon: 'language' },
      { href: '#', ariaLabel: 'ایمیل', icon: 'alternate_email' },
      { href: '#', ariaLabel: 'تالار گفتگو و لینکدین', icon: 'forum' },
      { href: '#', ariaLabel: 'اینستاگرام', icon: 'photo_camera' },
    ]);
  });
});
