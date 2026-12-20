import { RiskProfileId } from '../../../core/services/risk-profile-store';

export type AssetClassId = 'fixed-income' | 'gold' | 'equities' | 'cash' | 'digital-assets';

export type AssetRiskLevel = 'low' | 'medium' | 'high';

export interface PortfolioAsset {
  readonly id: string;
  readonly name: string;
  readonly ticker: string;
  readonly isLatinTicker: boolean;
  readonly assetClass: AssetClassId;
  readonly assetClassLabel: string;
  readonly weightPercent: number;
  readonly riskLevel: AssetRiskLevel;
  readonly riskLevelLabel: string;
  readonly rationale: string;
}

export interface ConstraintCheck {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly passed: boolean;
}

export interface PortfolioAllocation {
  readonly profileId: RiskProfileId;
  readonly profileLabel: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly maxDrawdownTargetPct: number;
  readonly rebalanceCadence: string;
  readonly assets: readonly PortfolioAsset[];
  readonly constraintChecks: readonly ConstraintCheck[];
}

export interface AssetClassSummary {
  readonly assetClass: AssetClassId;
  readonly label: string;
  readonly weightPercent: number;
}

export function sumAllocationWeights(assets: readonly PortfolioAsset[]): number {
  return assets.reduce((sum, asset) => sum + asset.weightPercent, 0);
}
