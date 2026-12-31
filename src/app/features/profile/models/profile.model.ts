export type ProfileRole = 'user' | 'analyst';

export type SignalOutcomeStatus = 'active' | 'successful' | 'failed' | 'modified' | 'canceled';

export type SignalDirection = 'buy' | 'sell' | 'neutral';

export type RiskLevelKey = 'low' | 'medium' | 'high';

export interface ProfileNavItem {
  readonly label: string;
  readonly route: string;
  readonly exact?: boolean;
  readonly icon:
    | 'grid'
    | 'user'
    | 'bell'
    | 'shield'
    | 'cart'
    | 'star'
    | 'card'
    | 'studio'
    | 'history'
    | 'chart'
    | 'wallet';
  readonly badgeKey?: 'cartCount';
}

export interface ProfileNavSection {
  readonly id: string;
  readonly title: string;
  readonly items: readonly ProfileNavItem[];
}

export interface AccountInfo {
  readonly displayName: string;
  readonly initials: string;
  readonly roleBadge: string;
  readonly email: string;
  readonly phone: string;
  readonly specialtyTitle: string;
  readonly bio: string;
  readonly markets: readonly string[];
  readonly memberSinceLabel: string;
  readonly verified: boolean;
}

export interface NotificationPreferences {
  readonly signalStatusAlerts: boolean;
  readonly weeklyDigestEmail: boolean;
  readonly telegramAlerts: boolean;
  readonly securityLoginAlerts: boolean;
}

export interface RecentActivityItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly symbol?: string;
  readonly timestampLabel: string;
  readonly icon: 'bookmark' | 'cart' | 'shield';
}

export interface FollowedAnalystSummary {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly markets: readonly string[];
  readonly winRatePercent: number;
  readonly alertsEnabled: boolean;
}

export interface SubscriptionInvoice {
  readonly id: string;
  readonly dateLabel: string;
  readonly planName: string;
  readonly amountToman: number;
  readonly status: 'paid' | 'pending';
}

export interface AnalystOwnedSignal {
  readonly id: string;
  readonly symbol: string;
  readonly symbolName: string;
  readonly isLatinSymbol: boolean;
  readonly market: string;
  readonly direction: SignalDirection;
  readonly targetPrice: string;
  readonly stopPrice: string;
  readonly takeProfitPct: number;
  readonly stopLossPct: number;
  readonly riskReward: number;
  readonly priceToman: number;
  readonly horizonLabel: string;
  readonly status: SignalOutcomeStatus;
  readonly originalNote: string;
  readonly modificationNote: string | null;
  readonly createdAtIso: string;
  readonly createdAtLabel: string;
  readonly modifiedAtLabel: string | null;
}

export interface AnalystMetricsSummary {
  readonly totalSignals: number;
  readonly activeCount: number;
  readonly successfulCount: number;
  readonly failedCount: number;
  readonly modifiedCount: number;
  readonly canceledCount: number;
  readonly winRatePercent: number;
  readonly maxDrawdownPercent: number;
  readonly estimatedEarningsToman: number;
  readonly finlaresScore: number;
  readonly followersCount: number;
}

export interface AnalystQualificationGate {
  readonly id: string;
  readonly label: string;
  readonly currentDisplay: string;
  readonly targetDisplay: string;
  readonly met: boolean;
}

export interface AnalystQualificationSummary {
  readonly qualified: boolean;
  readonly metCount: number;
  readonly totalGates: number;
  readonly gates: readonly AnalystQualificationGate[];
}

export interface AnalystEarningRecord {
  readonly id: string;
  readonly dateLabel: string;
  readonly description: string;
  readonly amountToman: number;
  readonly status: 'settled' | 'pending';
}

export interface CreateSignalInput {
  readonly symbol: string;
  readonly symbolName: string;
  readonly isLatinSymbol: boolean;
  readonly market: string;
  readonly direction: SignalDirection;
  readonly targetPrice: string;
  readonly stopPrice: string;
  readonly takeProfitPct: number;
  readonly stopLossPct: number;
  readonly priceToman: number;
  readonly horizonLabel: string;
  readonly originalNote: string;
}

export interface PortfolioPreviewSlice {
  readonly id: string;
  readonly label: string;
  readonly weightPercent: number;
  readonly tone: 'equities' | 'fixed-income' | 'gold' | 'digital-assets' | 'cash';
}

export const PORTFOLIO_PREVIEW_BY_RISK: Readonly<Record<RiskLevelKey, readonly PortfolioPreviewSlice[]>> = {
  low: [
    { id: 'fi', label: 'درآمد ثابت', weightPercent: 55, tone: 'fixed-income' },
    { id: 'gold', label: 'طلا', weightPercent: 20, tone: 'gold' },
    { id: 'cash', label: 'نقدینگی', weightPercent: 15, tone: 'cash' },
    { id: 'eq', label: 'سهام بزرگ', weightPercent: 10, tone: 'equities' },
  ],
  medium: [
    { id: 'eq', label: 'سهام بزرگ', weightPercent: 35, tone: 'equities' },
    { id: 'fi', label: 'درآمد ثابت', weightPercent: 30, tone: 'fixed-income' },
    { id: 'gold', label: 'طلا', weightPercent: 25, tone: 'gold' },
    { id: 'cash', label: 'نقدینگی', weightPercent: 10, tone: 'cash' },
  ],
  high: [
    { id: 'eq', label: 'سهام بزرگ', weightPercent: 50, tone: 'equities' },
    { id: 'gold', label: 'طلا', weightPercent: 20, tone: 'gold' },
    { id: 'fi', label: 'درآمد ثابت', weightPercent: 15, tone: 'fixed-income' },
    { id: 'digital', label: 'دارایی دیجیتال', weightPercent: 10, tone: 'digital-assets' },
    { id: 'cash', label: 'نقدینگی', weightPercent: 5, tone: 'cash' },
  ],
};

export const SIGNAL_OUTCOME_LABELS: Readonly<Record<SignalOutcomeStatus, string>> = {
  active: 'فعال',
  successful: 'موفق',
  failed: 'ناموفق',
  modified: 'اصلاح‌شده',
  canceled: 'لغوشده',
};

export const SIGNAL_DIRECTION_LABELS: Readonly<Record<SignalDirection, string>> = {
  buy: 'خرید',
  sell: 'فروش',
  neutral: 'خنثی',
};

export const RISK_PROFILE_LABELS: Readonly<Record<RiskLevelKey, string>> = {
  low: 'محافظه‌کارانه',
  medium: 'متعادل',
  high: 'جسورانه',
};

export const COMMON_NAV_SECTION: ProfileNavSection = {
  id: 'common',
  title: 'عمومی',
  items: [
    { label: 'نمای کلی', route: '/profile', exact: true, icon: 'grid' },
    { label: 'اطلاعات حساب', route: '/profile/account', icon: 'user' },
    { label: 'تنظیمات و اعلان‌ها', route: '/profile/settings', icon: 'bell' },
  ],
};

export const USER_NAV_SECTION: ProfileNavSection = {
  id: 'user',
  title: 'فضای سرمایه‌گذار',
  items: [
    { label: 'پروفایل ریسک و سبد', route: '/profile/portfolio', icon: 'shield' },
    {
      label: 'سیگنال‌ها و سبد خرید',
      route: '/profile/signals',
      icon: 'cart',
      badgeKey: 'cartCount',
    },
    { label: 'تحلیلگران دنبال‌شده', route: '/profile/watchlist', icon: 'star' },
    { label: 'اشتراک و مشاوره', route: '/profile/subscription', icon: 'card' },
  ],
};

export const ANALYST_NAV_SECTION: ProfileNavSection = {
  id: 'analyst',
  title: 'فضای تحلیلگر',
  items: [
    { label: 'میز کار و انتشار سیگنال', route: '/profile/analyst-studio', icon: 'studio' },
    { label: 'تاریخچه و اصلاح سیگنال', route: '/profile/my-signals', icon: 'history' },
    { label: 'عملکرد و احراز اعتبار', route: '/profile/performance', icon: 'chart' },
    { label: 'درآمد و تسویه‌حساب', route: '/profile/earnings', icon: 'wallet' },
  ],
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
  return persianDateTimeFormatter.format(date).replace(',', ' ·');
}

export function formatToman(amount: number): string {
  return new Intl.NumberFormat('fa-IR').format(amount);
}

export function computeRiskReward(takeProfitPct: number, stopLossPct: number): number {
  if (stopLossPct <= 0 || takeProfitPct <= 0) return 0;
  return Math.round((takeProfitPct / stopLossPct) * 10) / 10;
}

export function computeAnalystMetrics(
  signals: readonly AnalystOwnedSignal[],
  maxDrawdownPercent: number,
  estimatedEarningsToman: number,
  finlaresScore: number,
  followersCount: number,
): AnalystMetricsSummary {
  const activeCount = signals.filter((s) => s.status === 'active').length;
  const successfulCount = signals.filter((s) => s.status === 'successful').length;
  const failedCount = signals.filter((s) => s.status === 'failed').length;
  const modifiedCount = signals.filter((s) => s.status === 'modified').length;
  const canceledCount = signals.filter((s) => s.status === 'canceled').length;
  const resolved = successfulCount + failedCount;
  const winRatePercent = resolved > 0 ? Math.round((successfulCount / resolved) * 100) : 0;

  return {
    totalSignals: signals.length,
    activeCount,
    successfulCount,
    failedCount,
    modifiedCount,
    canceledCount,
    winRatePercent,
    maxDrawdownPercent,
    estimatedEarningsToman,
    finlaresScore,
    followersCount,
  };
}

export function computeAnalystQualification(
  metrics: AnalystMetricsSummary,
): AnalystQualificationSummary {
  const resolvedCount = metrics.successfulCount + metrics.failedCount;
  const fmt = new Intl.NumberFormat('fa-IR');

  const gates: readonly AnalystQualificationGate[] = [
    {
      id: 'min-resolved',
      label: 'حداقل سیگنال تعیین‌تکلیف‌شده',
      currentDisplay: `${fmt.format(resolvedCount)} سیگنال`,
      targetDisplay: 'حداقل ۲۰ سیگنال',
      met: resolvedCount >= 20,
    },
    {
      id: 'min-win-rate',
      label: 'نرخ موفقیت تاییدشده',
      currentDisplay: `${fmt.format(metrics.winRatePercent)}٪`,
      targetDisplay: 'حداقل ۶۰٪',
      met: metrics.winRatePercent >= 60,
    },
    {
      id: 'max-drawdown',
      label: 'کنترل حداکثر افت سرمایه',
      currentDisplay: `${fmt.format(metrics.maxDrawdownPercent)}٪`,
      targetDisplay: 'حداکثر ۱۵٪',
      met: metrics.maxDrawdownPercent <= 15,
    },
  ];

  const metCount = gates.filter((g) => g.met).length;
  return {
    qualified: metCount === gates.length,
    metCount,
    totalGates: gates.length,
    gates,
  };
}
