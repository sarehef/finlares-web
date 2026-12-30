import { Service } from '@angular/core';

import {
  AnalystDto,
  AnalystProfile,
  AnalystSignal,
  AnalystSignalDto,
  SignalBias,
  SignalStatus,
  toAnalystProfile,
  toAnalystSignal,
} from '../models/analyst.model';

export interface AnalystsPayload {
  readonly analysts: readonly AnalystProfile[];
  readonly signals: readonly AnalystSignal[];
}

interface SymbolTemplate {
  readonly symbol: string;
  readonly symbolName: string;
  readonly isLatin: boolean;
  readonly market: string;
}

const SYMBOL_TEMPLATES: readonly SymbolTemplate[] = [
  { symbol: 'فولاد', symbolName: 'فولاد مبارکه اصفهان', isLatin: false, market: 'بورس' },
  { symbol: 'فملی', symbolName: 'ملی صنایع مس ایران', isLatin: false, market: 'بورس' },
  { symbol: 'خودرو', symbolName: 'ایران خودرو', isLatin: false, market: 'بورس' },
  { symbol: 'شستا', symbolName: 'سرمایه‌گذاری تامین اجتماعی', isLatin: false, market: 'بورس' },
  { symbol: 'وبملت', symbolName: 'بانک ملت', isLatin: false, market: 'بورس' },
  { symbol: 'شپنا', symbolName: 'پالایش نفت اصفهان', isLatin: false, market: 'بورس' },
  { symbol: 'وتجارت', symbolName: 'بانک تجارت', isLatin: false, market: 'بورس' },
  { symbol: 'زاگرس', symbolName: 'پتروشیمی زاگرس', isLatin: false, market: 'فرابورس' },
  { symbol: 'کگهر', symbolName: 'سنگ آهن گهرزمین', isLatin: false, market: 'فرابورس' },
  { symbol: 'ذوب', symbolName: 'ذوب آهن اصفهان', isLatin: false, market: 'فرابورس' },
  { symbol: 'آریا', symbolName: 'پلیمر آریاساسول', isLatin: false, market: 'فرابورس' },
  { symbol: 'XAUUSD', symbolName: 'انس جهانی طلا', isLatin: true, market: 'طلای آنلاین' },
  { symbol: 'عیار', symbolName: 'صندوق پشتوانه طلا', isLatin: false, market: 'طلای آنلاین' },
  { symbol: 'کهربا', symbolName: 'صندوق طلای کهربا', isLatin: false, market: 'طلای آنلاین' },
  { symbol: 'BTC', symbolName: 'شاخص بیت‌کوین', isLatin: true, market: 'رمزارز' },
  { symbol: 'ETH', symbolName: 'شاخص اتریوم', isLatin: true, market: 'رمزارز' },
];

const REFERENCE_LEVELS: readonly string[] = [
  'محدوده مرجع شکست روند',
  'واکنش به ناحیه عرضه کلیدی',
  'محدوده تراکم میانگین متحرک',
  'ناحیه تقاضای میان‌مدت',
  'همگرایی حجم و مومنتوم',
  'شکست مقاومت ساختاری',
];

const STATUS_CYCLE: readonly SignalStatus[] = [
  'successful',
  'successful',
  'successful',
  'failed',
  'successful',
  'modified',
  'successful',
  'canceled',
  'successful',
  'failed',
];

const BIAS_CYCLE: readonly SignalBias[] = ['bullish', 'bullish', 'bearish', 'neutral'];

const TP_VALUES: readonly number[] = [5.4, 6.8, 7.2, 8.5, 9.6, 11.2, 12.5, 14.0, 15.8, 18.0];
const SL_VALUES: readonly number[] = [2.2, 2.5, 2.8, 3.1, 3.5, 3.9, 4.2, 4.8];

const ANALYST_PREFERRED_MARKETS: Readonly<Record<string, readonly string[]>> = {
  'arash-radmanesh': ['بورس', 'فرابورس'],
  'sara-karimi': ['بورس', 'فرابورس', 'طلای آنلاین'],
  'kian-farhadi': ['طلای آنلاین'],
  'negar-sharifi': ['رمزارز'],
  'mehdi-nouri': ['بورس', 'فرابورس'],
  'elham-tabesh': ['طلای آنلاین', 'رمزارز'],
};

function roundToOne(value: number): number {
  return Math.round(value * 10) / 10;
}

function buildOutcomeSummary(status: SignalStatus, tp: number, sl: number): string {
  switch (status) {
    case 'successful':
      return `تحقق سناریو با تغییر ${roundToOne(tp * 0.72)}٪+ در بازه ارزیابی`;
    case 'failed':
      return `عدم تحقق سناریو و برخورد با حد ابطال (${sl}٪-)`;
    case 'modified':
      return 'بازه ارزیابی پس از پایش نوسان بازار به‌روزرسانی شد';
    case 'canceled':
      return 'پیش از فعال شدن شرط ورود به دلیل تغییر نقدشوندگی لغو شد';
  }
}

/** Data adapter following the DTO -> Model boundary for analysts and signal histories. */
@Service({ autoProvided: false })
export class AnalystsApi {
  private readonly analystDtos: readonly AnalystDto[] = [
    {
      id: 'arash-radmanesh',
      name: 'آرش رادمنش',
      initials: 'آر',
      markets: ['بورس', 'فرابورس'],
      max_drawdown_pct: 6.4,
    },
    {
      id: 'sara-karimi',
      name: 'سارا کریمی',
      initials: 'سک',
      markets: ['بورس', 'فرابورس', 'طلای آنلاین'],
      max_drawdown_pct: 8.1,
    },
    {
      id: 'kian-farhadi',
      name: 'کیان فرهادی',
      initials: 'کف',
      markets: ['طلای آنلاین'],
      max_drawdown_pct: 4.2,
    },
    {
      id: 'negar-sharifi',
      name: 'نگار شریفی',
      initials: 'نش',
      markets: ['رمزارز'],
      max_drawdown_pct: 11.5,
    },
    {
      id: 'mehdi-nouri',
      name: 'مهدی نوری',
      initials: 'من',
      markets: ['بورس', 'فرابورس'],
      max_drawdown_pct: 5.3,
    },
    {
      id: 'elham-tabesh',
      name: 'الهام تابش',
      initials: 'ات',
      markets: ['طلای آنلاین', 'رمزارز'],
      max_drawdown_pct: 7.6,
    },
  ];

  private readonly seedSignalDtos: readonly AnalystSignalDto[] = [
    {
      id: 'SIG-2500',
      analyst_id: 'arash-radmanesh',
      timestamp_iso: '2026-12-26T09:15:00+03:30',
      symbol: 'فولاد',
      symbol_name: 'فولاد مبارکه اصفهان',
      is_latin_symbol: false,
      market: 'بورس',
      take_profit_pct: 11.2,
      stop_loss_pct: 3.5,
      risk_reward: 3.2,
      finlares_score: 91,
      bias: 'bullish',
      status: 'successful',
      reference_level: 'محدوده مرجع شکست روند',
      outcome_summary: 'تحقق سناریو با تغییر ۴٫۲٪+ در بازه ارزیابی',
      price_toman: 185_000,
    },
    {
      id: 'SIG-2499',
      analyst_id: 'arash-radmanesh',
      timestamp_iso: '2026-12-25T10:30:00+03:30',
      symbol: 'خودرو',
      symbol_name: 'ایران خودرو',
      is_latin_symbol: false,
      market: 'بورس',
      take_profit_pct: 8.4,
      stop_loss_pct: 2.8,
      risk_reward: 3.0,
      finlares_score: 79,
      bias: 'bullish',
      status: 'failed',
      reference_level: 'محدوده مقاومت میانی',
      outcome_summary: 'عدم تحقق سناریو و افت ۲٫۸٪- تا حد ابطال',
      price_toman: 120_000,
    },
    {
      id: 'SIG-2498',
      analyst_id: 'arash-radmanesh',
      timestamp_iso: '2026-12-24T11:00:00+03:30',
      symbol: 'فملی',
      symbol_name: 'ملی صنایع مس ایران',
      is_latin_symbol: false,
      market: 'بورس',
      take_profit_pct: 7.5,
      stop_loss_pct: 3.0,
      risk_reward: 2.5,
      finlares_score: 84,
      bias: 'neutral',
      status: 'modified',
      reference_level: 'محدوده تراکم میانگین متحرک',
      outcome_summary: 'بازه ارزیابی به دلیل افزایش نوسان کلان به‌روزرسانی شد',
      price_toman: 145_000,
      original_note: 'نسخه اولیه: افق ارزیابی ۷ روزه با شرط تثبیت بالای محدوده میانگین',
      modification_note: 'رکورد اصلی حفظ شد؛ پس از بررسی JEV Verifier افق ارزیابی به ۱۴ روز تعدیل شد.',
      modified_at_iso: '2026-12-24T14:20:00+03:30',
    },
    {
      id: 'SIG-2497',
      analyst_id: 'sara-karimi',
      timestamp_iso: '2026-12-23T11:45:00+03:30',
      symbol: 'شستا',
      symbol_name: 'سرمایه‌گذاری تامین اجتماعی',
      is_latin_symbol: false,
      market: 'بورس',
      take_profit_pct: 9.2,
      stop_loss_pct: 3.1,
      risk_reward: 2.97,
      finlares_score: 86,
      bias: 'bearish',
      status: 'successful',
      reference_level: 'واکنش به ناحیه عرضه',
      outcome_summary: 'تحقق اصلاح قیمتی ۳٫۶٪- مطابق فرضیه',
      price_toman: 160_000,
    },
    {
      id: 'SIG-2496',
      analyst_id: 'sara-karimi',
      timestamp_iso: '2026-12-22T12:15:00+03:30',
      symbol: 'زاگرس',
      symbol_name: 'پتروشیمی زاگرس',
      is_latin_symbol: false,
      market: 'فرابورس',
      take_profit_pct: 12.6,
      stop_loss_pct: 4.2,
      risk_reward: 3.0,
      finlares_score: 88,
      bias: 'bullish',
      status: 'canceled',
      reference_level: 'ناحیه نقدینگی کف کانال',
      outcome_summary: 'پیش از فعال شدن شرط ورود به دلیل تغییر نقدشوندگی لغو شد',
      price_toman: 135_000,
    },
    {
      id: 'SIG-2495',
      analyst_id: 'kian-farhadi',
      timestamp_iso: '2026-12-21T14:00:00+03:30',
      symbol: 'XAUUSD',
      symbol_name: 'انس جهانی طلا',
      is_latin_symbol: true,
      market: 'طلای آنلاین',
      take_profit_pct: 6.4,
      stop_loss_pct: 2.4,
      risk_reward: 2.67,
      finlares_score: 93,
      bias: 'bullish',
      status: 'successful',
      reference_level: 'واکنش به داده‌های تورمی کلان',
      outcome_summary: 'تحقق سناریو با تغییر ۱٫۸٪+ در افق هفتگی',
      price_toman: 220_000,
    },
    {
      id: 'SIG-2494',
      analyst_id: 'kian-farhadi',
      timestamp_iso: '2026-12-20T15:20:00+03:30',
      symbol: 'عیار',
      symbol_name: 'صندوق پشتوانه طلا',
      is_latin_symbol: false,
      market: 'طلای آنلاین',
      take_profit_pct: 5.8,
      stop_loss_pct: 2.2,
      risk_reward: 2.64,
      finlares_score: 89,
      bias: 'neutral',
      status: 'successful',
      reference_level: 'تعادل بین حباب صندوق و نرخ مرجع',
      outcome_summary: 'تثبیت در بازه هدف بدون انحراف قابل توجه',
      price_toman: 175_000,
    },
    {
      id: 'SIG-2493',
      analyst_id: 'negar-sharifi',
      timestamp_iso: '2026-12-19T18:30:00+03:30',
      symbol: 'BTC',
      symbol_name: 'شاخص بیت‌کوین',
      is_latin_symbol: true,
      market: 'رمزارز',
      take_profit_pct: 14.4,
      stop_loss_pct: 4.8,
      risk_reward: 3.0,
      finlares_score: 82,
      bias: 'neutral',
      status: 'successful',
      reference_level: 'پایش رژیم ریسک شبکه',
      outcome_summary: 'تشخیص صحیح دوره نوسان بالا و فعال‌سازی فیلتر احتیاط',
      price_toman: 240_000,
    },
    {
      id: 'SIG-2492',
      analyst_id: 'negar-sharifi',
      timestamp_iso: '2026-12-18T20:00:00+03:30',
      symbol: 'ETH',
      symbol_name: 'شاخص اتریوم',
      is_latin_symbol: true,
      market: 'رمزارز',
      take_profit_pct: 10.5,
      stop_loss_pct: 4.2,
      risk_reward: 2.5,
      finlares_score: 74,
      bias: 'bearish',
      status: 'canceled',
      reference_level: 'بررسی کاهش موقت نقدینگی شبکه',
      outcome_summary: 'به دلیل ناقص بودن داده منبع ثانویه لغو شد',
      price_toman: 150_000,
    },
    {
      id: 'SIG-2491',
      analyst_id: 'negar-sharifi',
      timestamp_iso: '2026-12-17T17:45:00+03:30',
      symbol: 'BTC',
      symbol_name: 'شاخص بیت‌کوین',
      is_latin_symbol: true,
      market: 'رمزارز',
      take_profit_pct: 9.8,
      stop_loss_pct: 4.5,
      risk_reward: 2.18,
      finlares_score: 71,
      bias: 'neutral',
      status: 'modified',
      reference_level: 'هشدار تمرکز جریان کوتاه‌مدت',
      outcome_summary: 'تغییر وزن هشدار پس از هم‌اندیشی چندعاملی',
      price_toman: 165_000,
      original_note: 'نسخه اولیه: سطح هشدار بالا به مدت ۷۲ ساعت',
      modification_note: 'نسخه اولیه آرشیو شد؛ پس از داوری نهایی سطح هشدار به متوسط کاهش یافت.',
      modified_at_iso: '2026-12-18T08:15:00+03:30',
    },
  ];

  private readonly signalDtos: readonly AnalystSignalDto[] = this.buildHundredSignals();

  private buildHundredSignals(): readonly AnalystSignalDto[] {
    const result: AnalystSignalDto[] = [...this.seedSignalDtos];
    const targetTotal = 100;
    const baseMs = Date.parse('2026-12-17T12:00:00+03:30');

    for (let i = result.length; i < targetTotal; i++) {
      const idx = i - this.seedSignalDtos.length;
      const analyst = this.analystDtos[idx % this.analystDtos.length];
      const allowedMarkets = ANALYST_PREFERRED_MARKETS[analyst.id] ?? ['بورس'];
      const candidates = SYMBOL_TEMPLATES.filter((t) => allowedMarkets.includes(t.market));
      const template = candidates[Math.floor(idx / 2) % candidates.length] ?? SYMBOL_TEMPLATES[0];

      const statusPoolOffset =
        analyst.id === 'kian-farhadi' || analyst.id === 'mehdi-nouri'
          ? 0
          : analyst.id === 'negar-sharifi'
            ? 3
            : idx;
      const status = STATUS_CYCLE[(idx + statusPoolOffset) % STATUS_CYCLE.length];
      const bias = BIAS_CYCLE[(idx + 1) % BIAS_CYCLE.length];
      const tp = TP_VALUES[(idx * 3 + 1) % TP_VALUES.length];
      const sl = SL_VALUES[(idx * 2 + 3) % SL_VALUES.length];
      const riskReward = Math.round((tp / sl) * 100) / 100;
      const score = 58 + ((idx * 13 + analyst.name.length * 7) % 39);
      const marketPremium =
        template.market === 'رمزارز' ? 40_000 : template.market === 'طلای آنلاین' ? 25_000 : 0;
      const priceToman =
        Math.round((85_000 + score * 1_100 + marketPremium) / 5_000) * 5_000;
      const timestampIso = new Date(baseMs - (idx + 1) * 6 * 60 * 60 * 1000).toISOString();
      const idNumber = 2490 - idx;

      result.push({
        id: `SIG-${idNumber}`,
        analyst_id: analyst.id,
        timestamp_iso: timestampIso,
        symbol: template.symbol,
        symbol_name: template.symbolName,
        is_latin_symbol: template.isLatin,
        market: template.market,
        take_profit_pct: tp,
        stop_loss_pct: sl,
        risk_reward: riskReward,
        finlares_score: score,
        bias,
        status,
        reference_level: REFERENCE_LEVELS[idx % REFERENCE_LEVELS.length],
        outcome_summary: buildOutcomeSummary(status, tp, sl),
        price_toman: priceToman,
      });
    }

    return result;
  }

  fetchAnalystsData(): AnalystsPayload {
    const analystNames = new Map(this.analystDtos.map((dto) => [dto.id, dto.name]));
    const signals = this.signalDtos
      .map((dto) => toAnalystSignal(dto, analystNames))
      .sort((a, b) => Date.parse(b.timestampIso) - Date.parse(a.timestampIso));
    const analysts = this.analystDtos.map((dto) => toAnalystProfile(dto, signals));
    return { analysts, signals };
  }
}
