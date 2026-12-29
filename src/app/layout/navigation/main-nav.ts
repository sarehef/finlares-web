import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

import { NavItem } from '../../shared/models/nav-item.model';

/** Primary navigation list supporting horizontal desktop bar (with dropdowns) and vertical drawer. */
@Component({
  selector: 'app-main-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './main-nav.html',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class MainNav {
  private static readonly hoverOpenDelayMs = 120;
  private static readonly hoverCloseDelayMs = 180;

  readonly items = input.required<readonly NavItem[]>();
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');
  /** Accessible name; required when a page has more than one <nav>. */
  readonly label = input('منوی اصلی');

  protected readonly openPath = signal<string | null>(null);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly currentUrl = signal(this.router.url);

  private openTimer: ReturnType<typeof setTimeout> | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearHoverTimers());

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.currentUrl.set(event.urlAfterRedirects);
        this.closeMenu();
      });
  }

  protected isOpen(path: string): boolean {
    return this.openPath() === path;
  }

  protected toggleMenu(path: string): void {
    this.clearHoverTimers();
    this.openPath.update((current) => (current === path ? null : path));
  }

  protected closeMenu(): void {
    this.clearHoverTimers();
    this.openPath.set(null);
  }

  protected onMouseEnter(path: string): void {
    if (this.orientation() !== 'horizontal') return;
    this.clearCloseTimer();
    if (this.openPath() === path) return;
    this.clearOpenTimer();
    this.openTimer = setTimeout(() => {
      this.openTimer = null;
      this.openPath.set(path);
    }, MainNav.hoverOpenDelayMs);
  }

  protected onMouseLeave(path: string): void {
    if (this.orientation() !== 'horizontal') return;
    this.clearOpenTimer();
    if (this.openPath() !== path) return;
    this.clearCloseTimer();
    this.closeTimer = setTimeout(() => {
      this.closeTimer = null;
      if (this.openPath() === path) {
        this.openPath.set(null);
      }
    }, MainNav.hoverCloseDelayMs);
  }

  protected isGroupActive(item: NavItem): boolean {
    const children = item.children;
    if (!children?.length) return false;
    const url = this.currentUrl().split('?')[0].split('#')[0];
    return children.some((child) =>
      child.exact ? url === child.path : url === child.path || url.startsWith(`${child.path}/`),
    );
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.orientation() !== 'horizontal' || !this.openPath()) return;
    const target = event.target as Node | null;
    if (target && !this.host.nativeElement.contains(target)) {
      this.closeMenu();
    }
  }

  private clearOpenTimer(): void {
    if (this.openTimer !== null) {
      clearTimeout(this.openTimer);
      this.openTimer = null;
    }
  }

  private clearCloseTimer(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  private clearHoverTimers(): void {
    this.clearOpenTimer();
    this.clearCloseTimer();
  }
}
