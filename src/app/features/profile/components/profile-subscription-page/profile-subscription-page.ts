import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { formatToman } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/** Subscription plan summary and mock billing history for investors. */
@Component({
  selector: 'app-profile-subscription-page',
  imports: [RouterLink],
  templateUrl: './profile-subscription-page.html',
})
export default class ProfileSubscriptionPage {
  protected readonly store = inject(ProfileStore);

  protected formatAmount(amount: number): string {
    return formatToman(amount);
  }
}
