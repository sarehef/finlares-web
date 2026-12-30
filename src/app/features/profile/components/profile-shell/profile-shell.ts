import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { ProfileSidebar } from '../profile-sidebar/profile-sidebar';

/**
 * Two-column workspace shell for `/profile` and its child routes.
 * Renders a sticky RTL sidebar on desktop (`>= lg`) and a collapsible drawer below `lg`.
 */
@Component({
  selector: 'app-profile-shell',
  imports: [RouterOutlet, ProfileSidebar],
  templateUrl: './profile-shell.html',
  styleUrl: './profile-shell.scss',
  host: {
    '(document:keydown.escape)': 'closeDrawer()',
  },
})
export default class ProfileShell {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly drawerOpen = signal(false);
  protected readonly currentPath = signal(this.normalizePath(this.router.url));

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        this.currentPath.set(this.normalizePath(event.urlAfterRedirects));
        this.drawerOpen.set(false);
      });
  }

  protected toggleDrawer(): void {
    this.drawerOpen.update((open) => !open);
  }

  protected closeDrawer(): void {
    this.drawerOpen.set(false);
  }

  private normalizePath(url: string): string {
    return url.split('?')[0]?.split('#')[0] || '/profile';
  }
}
