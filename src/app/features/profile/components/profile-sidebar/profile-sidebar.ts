import { Component, inject, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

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
  protected readonly store = inject(ProfileStore);
  protected readonly cart = inject(CartStore);

  readonly navigated = output<void>();

  protected switchRole(nextRole: ProfileRole): void {
    this.store.setRole(nextRole);
  }
}
