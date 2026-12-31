import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  PORTFOLIO_PREVIEW_BY_RISK,
  RISK_PROFILE_LABELS,
  RiskLevelKey,
  formatPersianDateTime,
} from '../../models/profile.model';

/** Summary of saved risk profile and inline AI portfolio allocation preview. */
@Component({
  selector: 'app-profile-portfolio-page',
  imports: [RouterLink, EmptyState, FaNumberPipe],
  templateUrl: './profile-portfolio-page.html',
})
export default class ProfilePortfolioPage {
  private readonly riskStore = inject(RiskProfileStore);

  protected readonly savedProfile = this.riskStore.savedProfile;

  protected readonly profileLabel = computed(() => {
    const id = this.riskStore.profileId();
    return id ? RISK_PROFILE_LABELS[id] : null;
  });

  protected readonly allocationSlices = computed(() => {
    const id: RiskLevelKey = this.riskStore.profileId() ?? 'medium';
    return PORTFOLIO_PREVIEW_BY_RISK[id];
  });

  protected readonly completedAtLabel = computed(() => {
    const iso = this.savedProfile()?.completedAtIso;
    return iso ? formatPersianDateTime(iso) : null;
  });
}
