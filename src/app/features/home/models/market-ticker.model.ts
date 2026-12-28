export type TickerMarket = 'stock' | 'gold' | 'crypto';
export type TickerTrend = 'up' | 'down' | 'flat';

/** Raw API/mock payload using snake_case per project DTO boundary convention. */
export interface MarketTickerDto {
  readonly id: string;
  readonly symbol: string;
  readonly name: string;
  readonly monogram: string;
  readonly is_latin: boolean;
  readonly market: TickerMarket;
  readonly price: number;
  readonly decimals: number;
  readonly change_pct_24h: number;
  readonly sparkline: readonly number[];
  readonly updated_at_iso: string;
}

/** UI-ready domain model consumed by LivePriceSection. */
export interface MarketTickerItem {
  readonly id: string;
  readonly symbol: string;
  readonly name: string;
  readonly monogram: string;
  readonly isLatin: boolean;
  readonly market: TickerMarket;
  readonly price: number;
  readonly decimals: number;
  readonly changePct24h: number;
  readonly trend: TickerTrend;
  readonly sparklinePoints: string;
  readonly updatedAtIso: string;
}

export const SPARKLINE_WIDTH = 88;
export const SPARKLINE_HEIGHT = 28;
const SPARKLINE_PAD_Y = 3;

/** Converts a numeric series into an SVG polyline points string safely. */
export function buildSparklinePoints(
  values: readonly number[],
  width: number = SPARKLINE_WIDTH,
  height: number = SPARKLINE_HEIGHT,
): string {
  if (values.length === 0) {
    return '';
  }

  const usableHeight = Math.max(1, height - SPARKLINE_PAD_Y * 2);
  if (values.length === 1) {
    const midY = (height / 2).toFixed(2);
    return `0,${midY} ${width},${midY}`;
  }

  let min = values[0];
  let max = values[0];
  for (let i = 1; i < values.length; i++) {
    if (values[i] < min) min = values[i];
    if (values[i] > max) max = values[i];
  }

  const span = max - min;
  const stepX = width / (values.length - 1);

  return values
    .map((val, index) => {
      const x = (index * stepX).toFixed(2);
      const y =
        span === 0
          ? (height / 2).toFixed(2)
          : (SPARKLINE_PAD_Y + usableHeight - ((val - min) / span) * usableHeight).toFixed(2);
      return `${x},${y}`;
    })
    .join(' ');
}

export function resolveTrend(changePct: number): TickerTrend {
  if (changePct > 0) return 'up';
  if (changePct < 0) return 'down';
  return 'flat';
}

export function toMarketTickerItem(dto: MarketTickerDto): MarketTickerItem {
  return {
    id: dto.id,
    symbol: dto.symbol,
    name: dto.name,
    monogram: dto.monogram,
    isLatin: dto.is_latin,
    market: dto.market,
    price: dto.price,
    decimals: dto.decimals,
    changePct24h: dto.change_pct_24h,
    trend: resolveTrend(dto.change_pct_24h),
    sparklinePoints: buildSparklinePoints(dto.sparkline),
    updatedAtIso: dto.updated_at_iso,
  };
}
