export type SignalStatus = 'successful' | 'failed' | 'modified' | 'canceled';

export type SignalBias = 'bullish' | 'bearish' | 'neutral';

/** API-boundary DTO for an analyst profile. */
export interface AnalystDto {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly markets: readonly string[];
  readonly max_drawdown_pct: number;
}

/** API-boundary DTO for an immutable timestamped signal record. */
export interface AnalystSignalDto {
  readonly id: string;
  readonly analyst_id: string;
  readonly timestamp_iso: string;
  readonly symbol: string;
  readonly symbol_name: string;
  readonly is_latin_symbol: boolean;
  readonly market: string;
  readonly take_profit_pct: number;
  readonly stop_loss_pct: number;
  readonly risk_reward: number;
  readonly finlares_score: number;
  readonly bias: SignalBias;
  readonly status: SignalStatus;
  readonly reference_level: string;
  readonly outcome_summary: string;
  readonly price_toman: number;
  readonly original_note?: string;
  readonly modification_note?: string;
  readonly modified_at_iso?: string;
}

/** Performance metrics computed from full signal history. */
export interface AnalystMetrics {
  readonly totalSignals: number;
  readonly successfulCount: number;
  readonly failedCount: number;
  readonly modifiedCount: number;
  readonly canceledCount: number;
  /** Ratio of successful signals over resolved (successful + failed) signals. */
  readonly winRatePercent: number;
  readonly maxDrawdownPercent: number;
}

export interface AnalystProfile {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly markets: readonly string[];
  readonly maxDrawdownPercent: number;
  readonly metrics: AnalystMetrics;
}

export interface AnalystSignal {
  readonly id: string;
  readonly analystId: string;
  readonly analystName: string;
  readonly timestampIso: string;
  readonly timestampLabel: string;
  readonly symbol: string;
  readonly symbolName: string;
  readonly isLatinSymbol: boolean;
  readonly market: string;
  readonly takeProfitPct: number;
  readonly stopLossPct: number;
  readonly riskReward: number;
  readonly finlaresScore: number;
  readonly bias: SignalBias;
  readonly biasLabel: string;
  readonly status: SignalStatus;
  readonly statusLabel: string;
  readonly referenceLevel: string;
  readonly outcomeSummary: string;
  readonly priceToman: number;
  readonly originalNote: string | null;
  readonly modificationNote: string | null;
  readonly modifiedAtLabel: string | null;
}

/** Signal card view model combining signal metrics with owning analyst metrics. */
export interface MarketplaceSignalItem {
  readonly signal: AnalystSignal;
  readonly analystInitials: string;
  readonly analystMarkets: readonly string[];
  readonly analystMetrics: AnalystMetrics;
}

export const SIGNAL_STATUS_LABELS: Readonly<Record<SignalStatus, string>> = {
  successful: 'موفق',
  failed: 'ناموفق',
  modified: 'اصلاح‌شده',
  canceled: 'لغوشده',
};

export const SIGNAL_BIAS_LABELS: Readonly<Record<SignalBias, string>> = {
  bullish: 'سناریوی صعودی',
  bearish: 'سناریوی نزولی',
  neutral: 'خنثی / انتظار',
};

const persianDateTimeFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function formatPersianDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return persianDateTimeFormatter.format(date);
}

export function computeAnalystMetrics(
  signals: readonly AnalystSignal[],
  maxDrawdownPercent: number,
): AnalystMetrics {
  const successfulCount = signals.filter((s) => s.status === 'successful').length;
  const failedCount = signals.filter((s) => s.status === 'failed').length;
  const modifiedCount = signals.filter((s) => s.status === 'modified').length;
  const canceledCount = signals.filter((s) => s.status === 'canceled').length;
  const resolved = successfulCount + failedCount;
  const winRatePercent = resolved > 0 ? Math.round((successfulCount / resolved) * 100) : 0;

  return {
    totalSignals: signals.length,
    successfulCount,
    failedCount,
    modifiedCount,
    canceledCount,
    winRatePercent,
    maxDrawdownPercent,
  };
}

export function toAnalystSignal(
  dto: AnalystSignalDto,
  analystNames: ReadonlyMap<string, string>,
): AnalystSignal {
  return {
    id: dto.id,
    analystId: dto.analyst_id,
    analystName: analystNames.get(dto.analyst_id) ?? dto.analyst_id,
    timestampIso: dto.timestamp_iso,
    timestampLabel: formatPersianDateTime(dto.timestamp_iso),
    symbol: dto.symbol,
    symbolName: dto.symbol_name,
    isLatinSymbol: dto.is_latin_symbol,
    market: dto.market,
    takeProfitPct: dto.take_profit_pct,
    stopLossPct: dto.stop_loss_pct,
    riskReward: dto.risk_reward,
    finlaresScore: dto.finlares_score,
    bias: dto.bias,
    biasLabel: SIGNAL_BIAS_LABELS[dto.bias],
    status: dto.status,
    statusLabel: SIGNAL_STATUS_LABELS[dto.status],
    referenceLevel: dto.reference_level,
    outcomeSummary: dto.outcome_summary,
    priceToman: dto.price_toman,
    originalNote: dto.original_note ?? null,
    modificationNote: dto.modification_note ?? null,
    modifiedAtLabel: dto.modified_at_iso ? formatPersianDateTime(dto.modified_at_iso) : null,
  };
}

export function toAnalystProfile(
  dto: AnalystDto,
  signals: readonly AnalystSignal[],
): AnalystProfile {
  const ownSignals = signals.filter((s) => s.analystId === dto.id);
  return {
    id: dto.id,
    name: dto.name,
    initials: dto.initials,
    markets: dto.markets,
    maxDrawdownPercent: dto.max_drawdown_pct,
    metrics: computeAnalystMetrics(ownSignals, dto.max_drawdown_pct),
  };
}
