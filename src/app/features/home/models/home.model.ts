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
