import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { ProfileStore } from '../../services/profile-store';

/** Followed analysts watchlist allowing alert toggle and unfollow actions. */
@Component({
  selector: 'app-profile-watchlist-page',
  imports: [RouterLink, EmptyState, FaNumberPipe],
  templateUrl: './profile-watchlist-page.html',
})
export default class ProfileWatchlistPage {
  protected readonly store = inject(ProfileStore);
}
