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

  it('should render the 3-column top navbar with 5 centered links and profile icon button', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.app-header__brand')?.textContent).toContain('FinLARES');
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

    const profileBtn = compiled.querySelector<HTMLAnchorElement>('header .app-header__end a.app-header__profile');
    expect(profileBtn?.getAttribute('href')).toBe('/profile');
    expect(profileBtn?.getAttribute('aria-label')).toBe('پروفایل کاربر');
    expect(profileBtn?.getAttribute('title')).toBe('پروفایل کاربر');
    expect(profileBtn?.textContent?.trim()).toBe('account_circle');
    expect(compiled.querySelector('header')?.classList.contains('is-scrolled')).toBe(false);
  });
});
