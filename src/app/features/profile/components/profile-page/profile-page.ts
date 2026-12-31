import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  PORTFOLIO_PREVIEW_BY_RISK,
  RISK_PROFILE_LABELS,
  RiskLevelKey,
  SIGNAL_DIRECTION_LABELS,
  SIGNAL_OUTCOME_LABELS,
  formatToman,
} from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/**
 * Dual-role overview dashboard at `/profile` tailored to FinLARES investor
 * and independent analyst workflows with subtle role-scoped theming.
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

  protected readonly activeRiskKey = computed<RiskLevelKey>(
    () => this.riskStore.profileId() ?? 'medium',
  );

  protected readonly hasSavedRiskProfile = computed(() => this.riskStore.savedProfile() !== null);

  protected readonly riskLabel = computed(() => {
    const id = this.riskStore.profileId();
    return id ? RISK_PROFILE_LABELS[id] : 'متعادل (پیش‌فرض)';
  });

  protected readonly riskScoreText = computed(() => {
    const saved = this.riskStore.savedProfile();
    if (!saved || saved.maxScore <= 0) return 'ارزیابی انجام نشده';
    const pct = Math.round((saved.score / saved.maxScore) * 100);
    return `امتیاز ${new Intl.NumberFormat('fa-IR').format(pct)} از ۱۰۰`;
  });

  protected readonly portfolioPreview = computed(
    () => PORTFOLIO_PREVIEW_BY_RISK[this.activeRiskKey()],
  );

  protected readonly telegramConnected = computed(() => this.store.preferences().telegramAlerts);

  protected readonly recentSignals = computed(() => this.store.analystSignals().slice(0, 4));

  protected readonly formattedEarnings = computed(() =>
    formatToman(this.store.analystMetrics().estimatedEarningsToman),
  );

  protected formatAmount(amount: number): string {
    return formatToman(amount);
  }

  protected segmentWidthPct(count: number): number {
    const total = this.store.analystMetrics().totalSignals;
    if (total <= 0 || count <= 0) return 0;
    return Math.max(4, Math.round((count / total) * 100));
  }
}
