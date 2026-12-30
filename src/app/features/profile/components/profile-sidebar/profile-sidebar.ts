import { Component, inject, output } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthStore } from '../../../../core/auth/auth-store';
import { CartStore } from '../../../../core/services/cart-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { ProfileRole } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/**
 * Right-side (RTL inline-start) navigation sidebar for `/profile`.
 * Displays account identity, demo role switcher, role-scoped links, and local mode notice.
 */
@Component({
  selector: 'app-profile-sidebar',
  imports: [RouterLink, RouterLinkActive, FaNumberPipe],
  templateUrl: './profile-sidebar.html',
  styleUrl: './profile-sidebar.scss',
})
export class ProfileSidebar {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  protected readonly store = inject(ProfileStore);
  protected readonly cart = inject(CartStore);

  readonly navigated = output<void>();

  protected switchRole(nextRole: ProfileRole): void {
    this.store.setRole(nextRole);
  }

  protected logout(): void {
    this.auth.logout();
    this.navigated.emit();
    void this.router.navigate(['/auth']);
  }
}
