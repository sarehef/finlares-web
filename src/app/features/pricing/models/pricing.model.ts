export type BillingCycleId = 'monthly' | 'quarterly' | 'semiannual';

export interface BillingCycleOption {
  readonly id: BillingCycleId;
  readonly label: string;
  readonly months: 1 | 3 | 6;
  readonly durationLabel: string;
  readonly discountPercent: number;
  readonly discountBadge?: string;
}

export interface TierFeatureItem {
  readonly id: string;
  readonly label: string;
  readonly included: boolean;
}

export interface SubscriptionTier {
  readonly id: 'basic' | 'pro' | 'platinum';
  readonly name: string;
  readonly tagline: string;
  readonly baseMonthlyToman: number;
  readonly recommendedBadge?: string;
  readonly highlightBadge?: string;
  readonly recommended?: boolean;
  readonly highlighted?: boolean;
  readonly features: readonly TierFeatureItem[];
}

export interface FlexibleOffering {
  readonly id: 'marketplace' | 'api' | 'copy-plugin';
  readonly audienceLabel: string;
  readonly title: string;
  readonly pricingHeadline: string;
  readonly pricingSubline: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly ctaRoute: string;
}
