import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';

/** Displays saved/cart signals synced directly with root `CartStore`. */
@Component({
  selector: 'app-profile-signals-page',
  imports: [RouterLink, EmptyState, FaNumberPipe],
  templateUrl: './profile-signals-page.html',
})
export default class ProfileSignalsPage {
  protected readonly cart = inject(CartStore);
}
