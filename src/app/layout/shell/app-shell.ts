import { NgOptimizedImage } from '@angular/common';
import {
  DOCUMENT,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';

import { NavItem } from '../../shared/models/nav-item.model';
import { AppFooter } from '../footer/app-footer';
import { AppHeader } from '../header/app-header';
import { MainNav } from '../navigation/main-nav';

/**
 * Application frame with a fixed top horizontal navbar (transparent at top,
 * frosted dark on scroll) and an off-canvas mobile drawer below `lg`.
 */
@Component({
  selector: 'app-shell',
  imports: [NgOptimizedImage, RouterOutlet, RouterLink, AppHeader, MainNav, AppFooter],
  templateUrl: './app-shell.html',
  host: {
    '(document:keydown.escape)': 'closeSidebar()',
  },
})
export class AppShell {
  protected readonly sidebarId = 'app-mobile-nav';
  protected readonly sidebarOpen = signal(false);
  protected readonly isScrolled = signal(false);

  protected readonly navItems: readonly NavItem[] = [
    { label: 'فین‌لارس', path: '/', exact: true },
    {
      label: 'محصولات',
      path: '/products',
      children: [
        { label: 'بازارکده سیگنال', path: '/analysts' },
        { label: 'سبد هوشمند و ریسک‌سنجی', path: '/portfolio' },
        { label: 'کپی‌تریدر', path: '/copy-trader' },
        { label: 'راهکارهای سازمانی', path: '/b2b' },
      ],
    },
    { label: 'نیوز فید و بلاگ', path: '/feed' },
    { label: 'آزمایشگاه محصول', path: '/catalog' },
    { label: 'تعرفه‌ها', path: '/pricing' },
    { label: 'درباره ما', path: '/about' },
    { label: 'تماس با ما', path: '/contact' },
    {
      label: 'سایر',
      path: '/more',
      children: [
        { label: 'قوانین و مقررات', path: '/terms' },
        { label: 'پشتیبانی', path: '/support' },
      ],
    },
  ];

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly header = viewChild.required(AppHeader);
  private readonly sidebar = viewChild.required<ElementRef<HTMLElement>>('sidebar');
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    const win = this.document.defaultView;
    if (win) {
      const updateScroll = (): void => this.isScrolled.set(win.scrollY > 0);
      updateScroll();
      win.addEventListener('scroll', updateScroll, { passive: true });
      win.addEventListener('resize', updateScroll, { passive: true });
      this.destroyRef.onDestroy(() => {
        win.removeEventListener('scroll', updateScroll);
        win.removeEventListener('resize', updateScroll);
      });
    }

    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.sidebarOpen.set(false);
        this.isScrolled.set((this.document.defaultView?.scrollY ?? 0) > 0);
        this.main().nativeElement.focus();
      });
  }

  protected toggleSidebar(): void {
    if (this.sidebarOpen()) {
      this.closeSidebar();
      return;
    }
    this.sidebarOpen.set(true);
    afterNextRender(
      () => this.sidebar().nativeElement.querySelector<HTMLElement>('a[href], button')?.focus(),
      { injector: this.injector },
    );
  }

  protected closeSidebar(): void {
    if (!this.sidebarOpen()) return;
    this.sidebarOpen.set(false);
    this.header().focusMenuButton();
  }
}
