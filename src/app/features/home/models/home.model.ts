export type EngineCapabilityId = 'evidence' | 'jev-verifier' | 'multi-agent';

export interface EngineCapability {
  readonly id: EngineCapabilityId;
  readonly step: number;
  readonly title: string;
  readonly technicalLabel?: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export type ChannelStatus = 'active' | 'coming-soon';

export interface ProductChannel {
  readonly id: string;
  readonly title: string;
  readonly technicalLabel?: string;
  readonly description: string;
  readonly status: ChannelStatus;
  readonly statusLabel: string;
  readonly route?: string;
  readonly actionLabel?: string;
}

export type NarrativeVisualId =
  | 'inflation-anchor'
  | 'past-mistakes'
  | 'smart-portfolio'
  | 'personalization'
  | 'transparent-ledger';

export type NarrativeAccent = 'teal' | 'sage' | 'gold' | 'burgundy' | 'slate';

export interface NarrativeStep {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
  readonly visualId: NarrativeVisualId;
  readonly accent: NarrativeAccent;
  readonly cardTitle: string;
  readonly cardSubtitle: string;
  readonly ctaLabel?: string;
  readonly ctaRoute?: string;
  readonly ctaFragment?: string;
  readonly isHeroTitle?: boolean;
  readonly reversed?: boolean;
}

export type RiskPresetId = 'low' | 'balanced' | 'high';

export interface RiskPreset {
  readonly id: RiskPresetId;
  readonly label: string;
  readonly bourse: number;
  readonly gold: number;
  readonly fixedIncome: number;
}

export type LedgerOutcome = 'success' | 'failed' | 'adjusted';

export interface LedgerSampleRow {
  readonly id: string;
  readonly name: string;
  readonly date: string;
  readonly outcome: LedgerOutcome;
  readonly outcomeLabel: string;
}

export interface SolutionPathway {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly actionLabel: string;
  readonly tint: 'gold' | 'teal' | 'slate' | 'burgundy';
  readonly icon: 'portfolio' | 'signals' | 'enterprise' | 'copy';
}
