import { Service } from '@angular/core';

import {
  AccountInfo,
  AnalystEarningRecord,
  AnalystOwnedSignal,
  FollowedAnalystSummary,
  NotificationPreferences,
  ProfileRole,
  RecentActivityItem,
  SubscriptionInvoice,
} from '../models/profile.model';

/**
 * Typed mock data adapter for the `/profile` portal.
 * Release 1 runs fully client-side without backend/auth.
 */
@Service()
export class ProfileMockData {
  readonly defaultPreferences: NotificationPreferences = {
    signalStatusAlerts: true,
    weeklyDigestEmail: true,
    telegramAlerts: false,
    securityLoginAlerts: true,
  };

  readonly defaultAccounts: Readonly<Record<ProfileRole, AccountInfo>> = {
    user: {
      displayName: 'کاربر فین‌لارس',
      initials: 'ک‌ف',
      roleBadge: 'کاربر',
      email: 'investor.demo@finlares.ir',
      phone: '۰۹۱۲۳۴۵۶۷۸۹',
      specialtyTitle: 'سرمایه‌گذار خرد',
      bio: 'علاقه‌مند به مدیریت سبد متعادل در بازارهای سهام، طلای آنلاین و پیگیری عملکرد مستند تحلیلگران.',
      markets: ['بورس', 'طلای آنلاین'],
      memberSinceLabel: 'مهر ۱۴۰۴',
      verified: true,
    },
    analyst: {
      displayName: 'تحلیلگر نمونه',
      initials: 'ت‌ن',
      roleBadge: 'تحلیلگر تاییدشده',
      email: 'analyst.demo@finlares.ir',
      phone: '۰۹۱۲۹۸۷۶۵۴۳',
      specialtyTitle: 'تحلیلگر کمی و میان‌مدت',
      bio: 'انتشار سناریوهای مبتنی بر مدیریت ریسک، ثبت شفاف تاریخچه تغییرناپذیر و گزارش‌دهی ساختاریافته.',
      markets: ['فلزات جهانی', 'فارکس', 'رمزارز'],
      memberSinceLabel: 'خرداد ۱۴۰۴',
      verified: true,
    },
  };

  readonly initialActivities: readonly RecentActivityItem[] = [
    {
      id: 'act-1',
      title: 'ذخیره سیگنال',
      description: 'سیگنال به فهرست ذخیره‌شده‌ها اضافه شد',
      symbol: 'XAUUSD',
      timestampLabel: '۹ دی ۱۴۰۵ · ۱۰:۴۲',
      icon: 'bookmark',
    },
    {
      id: 'act-2',
      title: 'افزودن سیگنال به سبد خرید',
      description: 'سیگنال در سبد خرید قرار گرفت',
      symbol: 'EURUSD',
      timestampLabel: '۸ دی ۱۴۰۵ · ۱۶:۲۰',
      icon: 'cart',
    },
    {
      id: 'act-3',
      title: 'به‌روزرسانی پروفایل ریسک',
      description: 'نتیجه آخرین ارزیابی: متعادل · امتیاز ۶۸ از ۱۰۰',
      timestampLabel: '۷ دی ۱۴۰۵ · ۰۹:۱۵',
      icon: 'shield',
    },
  ];

  readonly initialFollowedAnalysts: readonly FollowedAnalystSummary[] = [
    {
      id: 'arash-radmanesh',
      name: '**',
      initials: '**',
      markets: ['بورس', 'فرابورس'],
      winRatePercent: 72,
      alertsEnabled: true,
    },
    {
      id: 'sara-karimi',
      name: '**',
      initials: '**',
      markets: ['بورس', 'طلای آنلاین'],
      winRatePercent: 69,
      alertsEnabled: true,
    },
    {
      id: 'kian-farhadi',
      name: '**',
      initials: '**',
      markets: ['طلای آنلاین'],
      winRatePercent: 66,
      alertsEnabled: false,
    },
    {
      id: 'negar-sharifi',
      name: '**',
      initials: '**',
      markets: ['رمزارز'],
      winRatePercent: 64,
      alertsEnabled: true,
    },
    {
      id: 'mehdi-nouri',
      name: '**',
      initials: '**',
      markets: ['بورس', 'فرابورس'],
      winRatePercent: 71,
      alertsEnabled: false,
    },
  ];

  readonly invoices: readonly SubscriptionInvoice[] = [
    {
      id: 'INV-1405-104',
      dateLabel: '۱ دی ۱۴۰۵',
      planName: 'اشتراک پایه فین‌لارس (ماهانه)',
      amountToman: 690_000,
      status: 'paid',
    },
    {
      id: 'INV-1405-087',
      dateLabel: '۱ آذر ۱۴۰۵',
      planName: 'اشتراک پایه فین‌لارس (ماهانه)',
      amountToman: 690_000,
      status: 'paid',
    },
    {
      id: 'INV-1405-062',
      dateLabel: '۱۲ آبان ۱۴۰۵',
      planName: 'خرید تکی سیگنال از بازارکده',
      amountToman: 95_000,
      status: 'paid',
    },
  ];

  readonly earningsHistory: readonly AnalystEarningRecord[] = [
    {
      id: 'EARN-1405-09',
      dateLabel: '۵ دی ۱۴۰۵',
      description: 'تسویه سهم فروش سیگنال‌های بازارکده (آذرماه)',
      amountToman: 7_200_000,
      status: 'pending',
    },
    {
      id: 'EARN-1405-08',
      dateLabel: '۵ آذر ۱۴۰۵',
      description: 'تسویه سهم فروش سیگنال‌های بازارکده (آبان‌ماه)',
      amountToman: 6_100_000,
      status: 'settled',
    },
    {
      id: 'EARN-1405-07',
      dateLabel: '۵ آبان ۱۴۰۵',
      description: 'تسویه سهم اشتراک تحلیلگر (مهرماه)',
      amountToman: 5_200_000,
      status: 'settled',
    },
  ];

  /**
   * 24 immutable mock signals matching the Figma distribution:
   * 15 successful, 7 failed, 1 modified, 1 canceled (68% win rate over 22 resolved).
   */
  readonly initialAnalystSignals: readonly AnalystOwnedSignal[] = [
    {
      id: 'SIG-1405-024',
      symbol: 'XAUUSD',
      symbolName: 'انس جهانی طلا',
      isLatinSymbol: true,
      market: 'فلزات جهانی',
      direction: 'buy',
      targetPrice: '۳٬۴۵۰',
      stopPrice: '۳٬۳۵۰',
      takeProfitPct: 3.0,
      stopLossPct: 1.5,
      riskReward: 2.0,
      priceToman: 95_000,
      horizonLabel: 'کوتاه‌مدت (۱ تا ۲ هفته)',
      status: 'successful',
      originalNote: 'واکنش مثبت به ناحیه تقاضای کلیدی همراه با تایید مومنتوم.',
      modificationNote: null,
      createdAtIso: '2026-12-29T09:15:00Z',
      createdAtLabel: '۹ دی ۱۴۰۵ · ۰۹:۱۵',
      modifiedAtLabel: null,
    },
    {
      id: 'SIG-1405-023',
      symbol: 'EURUSD',
      symbolName: 'یورو به دلار',
      isLatinSymbol: true,
      market: 'فارکس',
      direction: 'sell',
      targetPrice: '۱٫۱۶۵۰',
      stopPrice: '۱٫۱۸۰۰',
      takeProfitPct: 1.8,
      stopLossPct: 0.9,
      riskReward: 2.0,
      priceToman: 85_000,
      horizonLabel: 'کوتاه‌مدت (۳ تا ۵ روز)',
      status: 'failed',
      originalNote: 'برخورد با مقاومت کوتاه‌مدت و احتمال اصلاح نزولی.',
      modificationNote: null,
      createdAtIso: '2026-12-27T14:30:00Z',
      createdAtLabel: '۷ دی ۱۴۰۵ · ۱۴:۳۰',
      modifiedAtLabel: null,
    },
    {
      id: 'SIG-1405-022',
      symbol: 'BTCUSDT',
      symbolName: 'بیت‌کوین',
      isLatinSymbol: true,
      market: 'رمزارز',
      direction: 'buy',
      targetPrice: '۹۸٬۵۰۰',
      stopPrice: '۹۲٬۰۰۰',
      takeProfitPct: 7.2,
      stopLossPct: 4.5,
      riskReward: 1.6,
      priceToman: 120_000,
      horizonLabel: 'میان‌مدت (۲ تا ۴ هفته)',
      status: 'modified',
      originalNote: 'شکست الگوی تراکم در تایم‌فریم چهارساعته.',
      modificationNote: 'حد ضرر به دلیل افزایش نوسان بازار به سطح حمایتی پایین‌تر منتقل شد.',
      createdAtIso: '2026-12-25T11:20:00Z',
      createdAtLabel: '۵ دی ۱۴۰۵ · ۱۱:۲۰',
      modifiedAtLabel: '۶ دی ۱۴۰۵ · ۱۶:۰۵',
    },
    {
      id: 'SIG-1405-021',
      symbol: 'XAGUSD',
      symbolName: 'انس جهانی نقره',
      isLatinSymbol: true,
      market: 'فلزات جهانی',
      direction: 'buy',
      targetPrice: '۳۴٫۲۰',
      stopPrice: '۳۲٫۱۰',
      takeProfitPct: 6.5,
      stopLossPct: 3.1,
      riskReward: 2.1,
      priceToman: 90_000,
      horizonLabel: 'کوتاه‌مدت (۱ تا ۲ هفته)',
      status: 'canceled',
      originalNote: 'ورود مشروط به تثبیت بالای محدوده مقاومتی.',
      modificationNote: 'پیش از فعال‌سازی نقطه ورود به دلیل انتشار داده‌های اقتصادی لغو شد.',
      createdAtIso: '2026-12-22T08:00:00Z',
      createdAtLabel: '۲ دی ۱۴۰۵ · ۰۸:۰۰',
      modifiedAtLabel: '۲ دی ۱۴۰۵ · ۱۵:۳۰',
    },
    ...buildHistoricalSignals(),
  ];
}

function buildHistoricalSignals(): AnalystOwnedSignal[] {
  const specs: readonly {
    id: string;
    symbol: string;
    symbolName: string;
    market: string;
    direction: 'buy' | 'sell';
    target: string;
    stop: string;
    rr: number;
    status: 'successful' | 'failed';
  }[] = [
    { id: 'SIG-1405-020', symbol: 'XAUUSD', symbolName: 'انس جهانی طلا', market: 'فلزات جهانی', direction: 'buy', target: '۳٬۴۱۰', stop: '۳٬۳۱۰', rr: 1.9, status: 'successful' },
    { id: 'SIG-1405-019', symbol: 'GBPUSD', symbolName: 'پوند به دلار', market: 'فارکس', direction: 'buy', target: '۱٫۲۹۵۰', stop: '۱٫۲۸۰۰', rr: 2.2, status: 'successful' },
    { id: 'SIG-1405-018', symbol: 'ETHUSDT', symbolName: 'اتریوم', market: 'رمزارز', direction: 'sell', target: '۳٬۱۰۰', stop: '۳٬۳۴۰', rr: 1.7, status: 'failed' },
    { id: 'SIG-1405-017', symbol: 'USDJPY', symbolName: 'دلار به ین', market: 'فارکس', direction: 'sell', target: '۱۴۸٫۲۰', stop: '۱۵۰٫۱۰', rr: 2.0, status: 'successful' },
    { id: 'SIG-1405-016', symbol: 'XAUUSD', symbolName: 'انس جهانی طلا', market: 'فلزات جهانی', direction: 'buy', target: '۳٬۳۶۰', stop: '۳٬۲۷۵', rr: 1.8, status: 'successful' },
    { id: 'SIG-1405-015', symbol: 'BTCUSDT', symbolName: 'بیت‌کوین', market: 'رمزارز', direction: 'buy', target: '۹۶٬۰۰۰', stop: '۹۰٬۵۰۰', rr: 2.1, status: 'successful' },
    { id: 'SIG-1405-014', symbol: 'EURUSD', symbolName: 'یورو به دلار', market: 'فارکس', direction: 'buy', target: '۱٫۱۸۴۰', stop: '۱٫۱۷۱۰', rr: 1.5, status: 'failed' },
    { id: 'SIG-1405-013', symbol: 'XAGUSD', symbolName: 'انس جهانی نقره', market: 'فلزات جهانی', direction: 'buy', target: '۳۳٫۵۰', stop: '۳۱٫۹۰', rr: 2.3, status: 'successful' },
    { id: 'SIG-1405-012', symbol: 'SOLUSDT', symbolName: 'سولانا', market: 'رمزارز', direction: 'buy', target: '۲۱۲', stop: '۱۹۶', rr: 2.0, status: 'successful' },
    { id: 'SIG-1405-011', symbol: 'AUDUSD', symbolName: 'دلار استرالیا', market: 'فارکس', direction: 'sell', target: '۰٫۶۵۲۰', stop: '۰٫۶۶۱۰', rr: 1.8, status: 'failed' },
    { id: 'SIG-1405-010', symbol: 'XAUUSD', symbolName: 'انس جهانی طلا', market: 'فلزات جهانی', direction: 'buy', target: '۳٬۳۲۰', stop: '۳٬۲۳۰', rr: 2.0, status: 'successful' },
    { id: 'SIG-1405-009', symbol: 'GBPUSD', symbolName: 'پوند به دلار', market: 'فارکس', direction: 'sell', target: '۱٫۲۶۱۰', stop: '۱٫۲۷۲۰', rr: 1.6, status: 'failed' },
    { id: 'SIG-1405-008', symbol: 'BTCUSDT', symbolName: 'بیت‌کوین', market: 'رمزارز', direction: 'buy', target: '۹۴٬۲۰۰', stop: '۸۸٬۹۰۰', rr: 2.4, status: 'successful' },
    { id: 'SIG-1405-007', symbol: 'EURUSD', symbolName: 'یورو به دلار', market: 'فارکس', direction: 'sell', target: '۱٫۱۵۹۰', stop: '۱٫۱۶۹۰', rr: 1.9, status: 'successful' },
    { id: 'SIG-1405-006', symbol: 'ETHUSDT', symbolName: 'اتریوم', market: 'رمزارز', direction: 'buy', target: '۳٬۵۲۰', stop: '۳٬۳۲۰', rr: 2.1, status: 'failed' },
    { id: 'SIG-1405-005', symbol: 'XAUUSD', symbolName: 'انس جهانی طلا', market: 'فلزات جهانی', direction: 'buy', target: '۳٬۲۹۰', stop: '۳٬۲۱۰', rr: 1.9, status: 'successful' },
    { id: 'SIG-1405-004', symbol: 'USDJPY', symbolName: 'دلار به ین', market: 'فارکس', direction: 'buy', target: '۱۵۳٫۴۰', stop: '۱۵۱٫۲۰', rr: 1.7, status: 'successful' },
    { id: 'SIG-1405-003', symbol: 'XAGUSD', symbolName: 'انس جهانی نقره', market: 'فلزات جهانی', direction: 'sell', target: '۳۰٫۸۰', stop: '۳۲٫۰۰', rr: 1.5, status: 'failed' },
    { id: 'SIG-1405-002', symbol: 'BTCUSDT', symbolName: 'بیت‌کوین', market: 'رمزارز', direction: 'buy', target: '۹۱٬۸۰۰', stop: '۸۶٬۴۰۰', rr: 2.2, status: 'successful' },
    { id: 'SIG-1405-001', symbol: 'EURUSD', symbolName: 'یورو به دلار', market: 'فارکس', direction: 'buy', target: '۱٫۱۷۵۰', stop: '۱٫۱۶۱۰', rr: 2.0, status: 'successful' },
  ];

  return specs.map((spec, index) => {
    const dayOffset = 10 + index * 2;
    const date = new Date(Date.UTC(2026, 11, 20 - dayOffset, 10, 0));
    const dayNumber = Math.max(1, 28 - index);
    return {
      id: spec.id,
      symbol: spec.symbol,
      symbolName: spec.symbolName,
      isLatinSymbol: true,
      market: spec.market,
      direction: spec.direction,
      targetPrice: spec.target,
      stopPrice: spec.stop,
      takeProfitPct: Math.round(spec.rr * 2.1 * 10) / 10,
      stopLossPct: 2.1,
      riskReward: spec.rr,
      priceToman: 85_000 + (index % 4) * 15_000,
      horizonLabel: index % 2 === 0 ? 'کوتاه‌مدت (۱ تا ۲ هفته)' : 'میان‌مدت (۲ تا ۴ هفته)',
      status: spec.status,
      originalNote: 'تحلیل ثبت‌شده بر مبنای ساختار روند و نسبت ریسک به ریوارد تعریف‌شده.',
      modificationNote: null,
      createdAtIso: date.toISOString(),
      createdAtLabel: `${new Intl.NumberFormat('fa-IR').format(dayNumber)} آذر ۱۴۰۵ · ۱۰:۰۰`,
      modifiedAtLabel: null,
    };
  });
}
