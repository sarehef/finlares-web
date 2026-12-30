import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  RISK_PROFILE_LABELS,
  SIGNAL_DIRECTION_LABELS,
  SIGNAL_OUTCOME_LABELS,
  formatToman,
} from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/**
 * Dual-role overview dashboard at `/profile` mirroring the Investor and
 * Verified Analyst Figma frames.
 */
@Component({
  selector: 'app-profile-page',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export default class ProfilePage {
  protected readonly store = inject(ProfileStore);
  protected readonly cart = inject(CartStore);
  private readonly riskStore = inject(RiskProfileStore);

  protected readonly directionLabels = SIGNAL_DIRECTION_LABELS;
  protected readonly statusLabels = SIGNAL_OUTCOME_LABELS;

  protected readonly riskLabel = computed(() => {
    const id = this.riskStore.profileId();
    return id ? RISK_PROFILE_LABELS[id] : 'ثبت‌نشده';
  });

  protected readonly riskScoreText = computed(() => {
    const saved = this.riskStore.savedProfile();
    if (!saved || saved.maxScore <= 0) return '۶۸ / ۱۰۰';
    const pct = Math.round((saved.score / saved.maxScore) * 100);
    return `${new Intl.NumberFormat('fa-IR').format(pct)} / ۱۰۰`;
  });

  protected readonly recentSignals = computed(() => this.store.analystSignals().slice(0, 3));

  protected readonly formattedEarnings = computed(() =>
    formatToman(this.store.analystMetrics().estimatedEarningsToman),
  );

  protected segmentWidthPct(count: number): number {
    const total = this.store.analystMetrics().totalSignals;
    if (total <= 0 || count <= 0) return 0;
    return Math.max(4, Math.round((count / total) * 100));
  }
}
