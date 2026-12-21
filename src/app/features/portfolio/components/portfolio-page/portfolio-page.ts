import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RiskProfileId, RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import {
  AssetClassId,
  AssetRiskLevel,
  PortfolioAllocation,
  sumAllocationWeights,
} from '../../models/portfolio.model';
import { PortfolioData } from '../../services/portfolio-data';

interface ProfileSwitchOption {
  readonly id: RiskProfileId;
  readonly label: string;
}

/** Experimental B2C portfolio allocation dashboard reading from RiskProfileStore. */
@Component({
  selector: 'app-portfolio-page',
  imports: [RouterLink, DisclaimerBanner, FaNumberPipe],
  templateUrl: './portfolio-page.html',
  styleUrl: './portfolio-page.scss',
})
export default class PortfolioPage {
  private readonly data = inject(PortfolioData);
  private readonly riskStore = inject(RiskProfileStore);

  protected readonly hasStoredProfile = computed(() => this.riskStore.profileId() !== null);

  protected readonly activeProfileId = computed<RiskProfileId>(
    () => this.riskStore.profileId() ?? 'medium',
  );

  protected readonly profileOptions: readonly ProfileSwitchOption[] = this.data.profileOrder.map(
    (id) => ({
      id,
      label: this.data.allocations[id].profileLabel,
    }),
  );

  protected readonly allocation = computed<PortfolioAllocation>(
    () => this.data.allocations[this.activeProfileId()],
  );

  protected readonly totalWeight = computed(() =>
    sumAllocationWeights(this.allocation().assets),
  );

  protected selectProfile(profileId: RiskProfileId): void {
    this.riskStore.setProfileId(profileId);
  }

  protected segmentClass(assetClass: AssetClassId): string {
    return `fl-segment--${assetClass}`;
  }

  protected riskBadgeClass(level: AssetRiskLevel): string {
    switch (level) {
      case 'low':
        return 'bg-body-tertiary text-body border';
      case 'medium':
        return 'text-bg-secondary';
      case 'high':
        return 'text-bg-primary';
    }
  }
}
