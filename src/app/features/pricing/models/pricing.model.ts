export interface SubscriptionPlan {
  readonly id: 'monthly' | 'quarterly' | 'semiannual';
  readonly name: string;
  readonly durationLabel: string;
  readonly totalPriceToman: number;
  readonly monthlyEquivalentToman: number;
  readonly discountBadge?: string;
  readonly recommendedBadge?: string;
  readonly highlightBadge?: string;
  readonly recommended?: boolean;
  readonly highlighted?: boolean;
  readonly features: readonly string[];
  readonly ctaLabel: string;
  readonly ctaRoute: string;
}

export interface CommercialChannel {
  readonly id: 'marketplace' | 'api' | 'custom';
  readonly audience: 'C2B' | 'B2B';
  readonly englishName: string;
  readonly title: string;
  readonly rateDisplay: string;
  readonly rateCaption: string;
  readonly noteParts: readonly { readonly text: string; readonly ltr?: boolean }[];
  readonly phaseLabel: string;
  readonly ctaLabel: string;
  readonly ctaRoute: string;
}

export type RoadmapTone = 'teal' | 'neutral' | 'gold';

export interface ComparisonRow {
  readonly id: string;
  readonly channel: string;
  readonly audience: 'C2B' | 'B2B';
  readonly revenueModel: string;
  readonly baseRate: string;
  readonly phasePrefix: string;
  readonly phaseCode?: string;
  readonly phaseTone: RoadmapTone;
}

