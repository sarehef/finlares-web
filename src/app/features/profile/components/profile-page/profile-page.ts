import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RiskProfileId, RiskProfileStore } from '../../../../core/services/risk-profile-store';

const PROFILE_LABELS: Readonly<Record<RiskProfileId, string>> = {
  low: 'محافظه‌کارانه / ریسک پایین',
  medium: 'متعادل / ریسک متوسط',
  high: 'جسورانه / ریسک بالا',
};

/** User profile hub hosting private portfolio, risk assessment, and B2B links. */
@Component({
  selector: 'app-profile-page',
  imports: [RouterLink],
  templateUrl: './profile-page.html',
})
export default class ProfilePage {
  private readonly riskStore = inject(RiskProfileStore);

  protected readonly savedProfile = this.riskStore.savedProfile;
  protected readonly profileLabel = computed(() => {
    const id = this.riskStore.profileId();
    return id ? PROFILE_LABELS[id] : 'ثبت‌نشده';
  });
}
