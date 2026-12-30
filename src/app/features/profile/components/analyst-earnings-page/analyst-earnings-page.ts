import { Component, inject } from '@angular/core';

import { formatToman } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/** Mock earnings and settlement history view for verified analysts. */
@Component({
  selector: 'app-analyst-earnings-page',
  templateUrl: './analyst-earnings-page.html',
})
export default class AnalystEarningsPage {
  protected readonly store = inject(ProfileStore);

  protected formatAmount(amount: number): string {
    return formatToman(amount);
  }
}
