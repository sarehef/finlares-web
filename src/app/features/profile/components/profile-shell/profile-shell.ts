import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { ProfileStore } from '../../services/profile-store';
import { ProfileSidebar } from '../profile-sidebar/profile-sidebar';

/**
 * Two-column workspace shell for `/profile` and its child routes.
 * Exposes `data-portal-role` for subtle emerald (investor) vs. indigo (analyst) theming.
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
  protected readonly store = inject(ProfileStore);

  protected readonly drawerOpen = signal(false);
  protected readonly roleTitle = computed(() =>
    this.store.role() === 'analyst' ? 'پنل تحلیلگر' : 'پنل سرمایه‌گذار',
  );

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.drawerOpen.set(false);
      });
  }

  protected toggleDrawer(): void {
    this.drawerOpen.update((open) => !open);
  }

  protected closeDrawer(): void {
    this.drawerOpen.set(false);
  }
}
