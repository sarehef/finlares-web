import { RiskProfileId } from '../../../core/services/risk-profile-store';

export interface RiskOption {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly score: number;
}

export interface RiskQuestion {
  readonly id: string;
  readonly order: number;
  readonly category: string;
  readonly prompt: string;
  readonly options: readonly RiskOption[];
}

export interface RiskProfileResult {
  readonly id: RiskProfileId;
  readonly label: string;
  readonly shortLabel: string;
  readonly minScore: number;
  readonly maxScore: number;
  readonly rationale: string;
  readonly maxVolatilityNote: string;
  readonly exposureNote: string;
  readonly badgeTone: 'success' | 'warning' | 'danger';
}

export function resolveRiskProfileId(score: number): RiskProfileId {
  if (score <= 8) return 'low';
  if (score <= 12) return 'medium';
  return 'high';
}

export function calculateTotalScore(
  questions: readonly RiskQuestion[],
  answers: Readonly<Record<string, number>>,
): number {
  return questions.reduce((sum, question) => sum + (answers[question.id] ?? 0), 0);
}
