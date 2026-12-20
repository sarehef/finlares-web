import { Service } from '@angular/core';

import {
  AnalystSignal,
  AnalystSignalDto,
  VirtualAnalyst,
  VirtualAnalystDto,
  toAnalystSignal,
  toVirtualAnalyst,
} from '../models/analyst.model';

export interface AnalystsPayload {
  readonly analysts: readonly VirtualAnalyst[];
  readonly signals: readonly AnalystSignal[];
}

/**
 * Mock in-memory adapter following the blueprint DTO -> Model boundary.
 * All records are synthetic historical evaluation entries for MVP transparency review.
 */
@Service({ autoProvided: false })
export class AnalystsApi {
  private readonly analystDtos: readonly VirtualAnalystDto[] = [
    {
      id: 'tech-momentum',
      name: 'آرش — مومنتوم و روند',
      strategy_title: 'تحلیل تکنیکال و مومنتوم',
      strategy_code: 'Technical / Momentum',
      description:
        'ارزیابی شتاب قیمت، میانگین‌های متحرک و واگرایی شاخص‌های تکنیکال بر پایه داده‌های ساختاریافته بازار سهام.',
      max_drawdown_pct: 6.4,
      risk_adjusted_note: 'نسبت ریسک به بازده تعدیل‌شده (آزمایشی): متوسط و کنترل‌شده',
    },
    {
      id: 'price-action-smc',
      name: 'سارا — پرایس‌اکشن و ساختار بازار',
      strategy_title: 'ساختار بازار و نواحی نقدینگی',
      strategy_code: 'Price Action / SMC',
      description:
        'بررسی شکست ساختار، نواحی عرضه و تقاضا و کیفیت جریان سفارش‌ها با راستی‌آزمایی JEV Verifier.',
      max_drawdown_pct: 8.1,
      risk_adjusted_note: 'نسبت ریسک به بازده تعدیل‌شده (آزمایشی): حساس به نوسانات کوتاه‌مدت',
    },
    {
      id: 'macro-gold',
      name: 'کیان — اقتصاد کلان و طلا',
      strategy_title: 'تحلیل کلان و دارایی‌های امن',
      strategy_code: 'Macro / Gold',
      description:
        'تحلیل همبستگی نرخ بهره، تورم، شاخص دلار و صندوق‌های مبتنی بر طلا با افق میان‌مدت.',
      max_drawdown_pct: 4.2,
      risk_adjusted_note: 'نسبت ریسک به بازده تعدیل‌شده (آزمایشی): نوسان پایین‌تر نسبت به سهام',
    },
    {
      id: 'onchain-risk',
      name: 'نگار — درون‌زنجیره‌ای و فیلتر ریسک',
      strategy_title: 'پایش ریسک درون‌زنجیره‌ای (ارزیابی تاریخی)',
      strategy_code: 'On-Chain / Risk-filtered',
      description:
        'پایش داده‌های تجمیعی شبکه و رژیم نوسان صرفاً برای ارزیابی تاریخی و کنترل ریسک؛ بدون توصیه خرید یا فروش رمزارز.',
      max_drawdown_pct: 11.5,
      risk_adjusted_note: 'نسبت ریسک به بازده تعدیل‌شده (آزمایشی): ریسک نوسان بالا؛ نیازمند فیلتر سرمایه',
    },
  ];

  private readonly signalDtos: readonly AnalystSignalDto[] = [
    // Technical / Momentum
    {
      id: 'SIG-2416',
      analyst_id: 'tech-momentum',
      timestamp_iso: '2026-12-18T09:15:00+03:30',
      symbol: 'فولاد',
      symbol_name: 'فولاد مبارکه اصفهان',
      is_latin_symbol: false,
      bias: 'bullish',
      status: 'successful',
      reference_level: 'محدوده مرجع ارزیابی تاریخی (آزمایشی)',
      outcome_summary: 'تحقق سناریو با تغییر ۴٫۲٪+ در بازه ارزیابی',
    },
    {
      id: 'SIG-2411',
      analyst_id: 'tech-momentum',
      timestamp_iso: '2026-12-12T10:30:00+03:30',
      symbol: 'خودرو',
      symbol_name: 'ایران خودرو',
      is_latin_symbol: false,
      bias: 'bullish',
      status: 'failed',
      reference_level: 'محدوده شکست مقاومت تاریخی (آزمایشی)',
      outcome_summary: 'عدم تحقق سناریو و افت ۲٫۸٪- تا حد ابطال',
    },
    {
      id: 'SIG-2405',
      analyst_id: 'tech-momentum',
      timestamp_iso: '2026-12-06T11:00:00+03:30',
      symbol: 'فملی',
      symbol_name: 'ملی صنایع مس ایران',
      is_latin_symbol: false,
      bias: 'neutral',
      status: 'modified',
      reference_level: 'محدوده تراکم میانگین متحرک (آزمایشی)',
      outcome_summary: 'بازه ارزیابی به دلیل افزایش نوسان کلان به‌روزرسانی شد',
      original_note: 'نسخه اولیه: افق ارزیابی ۷ روزه با شرط تثبیت بالای محدوده میانگین',
      modification_note: 'رکورد اصلی حفظ شد؛ پس از بررسی JEV Verifier افق ارزیابی به ۱۴ روز تعدیل شد.',
      modified_at_iso: '2026-12-08T14:20:00+03:30',
    },
    {
      id: 'SIG-2401',
      analyst_id: 'tech-momentum',
      timestamp_iso: '2026-12-01T09:05:00+03:30',
      symbol: 'TEDPIX',
      symbol_name: 'شاخص کل بورس',
      is_latin_symbol: true,
      bias: 'bullish',
      status: 'successful',
      reference_level: 'شکست خط روند میان‌مدت (آزمایشی)',
      outcome_summary: 'هم‌راستایی سناریو با رشد ۲٫۹٪+ شاخص در دوره آزمایشی',
    },

    // Price Action / SMC
    {
      id: 'SIG-2415',
      analyst_id: 'price-action-smc',
      timestamp_iso: '2026-12-17T11:45:00+03:30',
      symbol: 'شستا',
      symbol_name: 'سرمایه‌گذاری تامین اجتماعی',
      is_latin_symbol: false,
      bias: 'bearish',
      status: 'successful',
      reference_level: 'واکنش به ناحیه عرضه تاریخی (آزمایشی)',
      outcome_summary: 'تحقق اصلاح قیمتی ۳٫۶٪- مطابق فرضیه ریسک',
    },
    {
      id: 'SIG-2410',
      analyst_id: 'price-action-smc',
      timestamp_iso: '2026-12-11T12:15:00+03:30',
      symbol: 'وبملت',
      symbol_name: 'بانک ملت',
      is_latin_symbol: false,
      bias: 'bullish',
      status: 'canceled',
      reference_level: 'ناحیه نقدینگی کف کانال (آزمایشی)',
      outcome_summary: 'پیش از فعال شدن شرط ورود به دلیل تغییر نقدشوندگی لغو شد',
    },
    {
      id: 'SIG-2406',
      analyst_id: 'price-action-smc',
      timestamp_iso: '2026-12-07T09:40:00+03:30',
      symbol: 'شپنا',
      symbol_name: 'پالایش نفت اصفهان',
      is_latin_symbol: false,
      bias: 'bullish',
      status: 'failed',
      reference_level: 'بازگشت از ناحیه تقاضا (آزمایشی)',
      outcome_summary: 'شکست ناحیه تقاضا و ثبت خطای ۳٫۱٪- در ارزیابی آزمایشی',
    },
    {
      id: 'SIG-2402',
      analyst_id: 'price-action-smc',
      timestamp_iso: '2026-12-02T10:10:00+03:30',
      symbol: 'وتجارت',
      symbol_name: 'بانک تجارت',
      is_latin_symbol: false,
      bias: 'bullish',
      status: 'modified',
      reference_level: 'ناحیه عدم تعادل قیمتی (آزمایشی)',
      outcome_summary: 'سطح ابطال سناریو پس از گزارش جدید تنگ‌تر شد',
      original_note: 'نسخه اولیه: سطح ابطال در فاصله ۴٫۵٪ پایین‌تر از محدوده مرجع',
      modification_note: 'بدون حذف سابقه اولیه، حد ابطال برای کاهش ریسک به ۲٫۸٪ اصلاح شد.',
      modified_at_iso: '2026-12-03T16:05:00+03:30',
    },

    // Macro / Gold
    {
      id: 'SIG-2414',
      analyst_id: 'macro-gold',
      timestamp_iso: '2026-12-16T14:00:00+03:30',
      symbol: 'XAUUSD',
      symbol_name: 'انس جهانی طلا (ارزیابی کلان)',
      is_latin_symbol: true,
      bias: 'bullish',
      status: 'successful',
      reference_level: 'واکنش به داده‌های تورمی کلان (آزمایشی)',
      outcome_summary: 'تحقق سناریو با تغییر ۱٫۸٪+ در افق هفتگی',
    },
    {
      id: 'SIG-2409',
      analyst_id: 'macro-gold',
      timestamp_iso: '2026-12-10T15:20:00+03:30',
      symbol: 'عیار',
      symbol_name: 'صندوق پشتوانه طلا',
      is_latin_symbol: false,
      bias: 'neutral',
      status: 'successful',
      reference_level: 'تعادل بین حباب صندوق و نرخ مرجع (آزمایشی)',
      outcome_summary: 'تثبیت در بازه پیش‌بینی‌شده بدون انحراف قابل توجه',
    },
    {
      id: 'SIG-2404',
      analyst_id: 'macro-gold',
      timestamp_iso: '2026-12-05T13:10:00+03:30',
      symbol: 'DXY',
      symbol_name: 'شاخص دلار آمریکا (متغیر کلان)',
      is_latin_symbol: true,
      bias: 'bearish',
      status: 'failed',
      reference_level: 'انتظار افت هم‌زمان با گزارش اشتغال (آزمایشی)',
      outcome_summary: 'واکنش معکوس بازار و عدم تحقق فرضیه (۱٫۲٪-)',
    },

    // On-Chain / Risk-filtered (strictly neutral historical evaluation records)
    {
      id: 'SIG-2413',
      analyst_id: 'onchain-risk',
      timestamp_iso: '2026-12-15T18:30:00+03:30',
      symbol: 'BTC-IDX',
      symbol_name: 'شاخص نوسان درون‌زنجیره‌ای (تاریخی)',
      is_latin_symbol: true,
      bias: 'neutral',
      status: 'successful',
      reference_level: 'پایش رژیم ریسک شبکه (داده ارزیابی تاریخی)',
      outcome_summary: 'تشخیص صحیح دوره نوسان بالا و فعال‌سازی فیلتر احتیاط',
    },
    {
      id: 'SIG-2408',
      analyst_id: 'onchain-risk',
      timestamp_iso: '2026-12-09T20:00:00+03:30',
      symbol: 'ETH-IDX',
      symbol_name: 'شاخص فعالیت شبکه (تاریخی)',
      is_latin_symbol: true,
      bias: 'bearish',
      status: 'canceled',
      reference_level: 'بررسی کاهش موقت نقدینگی شبکه (آزمایشی)',
      outcome_summary: 'به دلیل ناقص بودن داده منبع ثانویه، سیگنال پیش از ثبت نهایی لغو شد',
    },
    {
      id: 'SIG-2403',
      analyst_id: 'onchain-risk',
      timestamp_iso: '2026-12-04T17:45:00+03:30',
      symbol: 'BTC-IDX',
      symbol_name: 'شاخص جریان ورودی صرافی‌ها (تاریخی)',
      is_latin_symbol: true,
      bias: 'neutral',
      status: 'modified',
      reference_level: 'هشدار تمرکز جریان کوتاه‌مدت (آزمایشی)',
      outcome_summary: 'تغییر وزن هشدار ریسک پس از هم‌اندیشی چندعاملی',
      original_note: 'نسخه اولیه: سطح هشدار ریسک بالا به مدت ۷۲ ساعت',
      modification_note: 'نسخه اولیه آرشیو شد؛ پس از داوری LLM-as-a-Judge سطح هشدار به متوسط کاهش یافت.',
      modified_at_iso: '2026-12-05T08:15:00+03:30',
    },
    {
      id: 'SIG-2399',
      analyst_id: 'onchain-risk',
      timestamp_iso: '2026-11-29T19:10:00+03:30',
      symbol: 'ETH-IDX',
      symbol_name: 'شاخص نسبت ریسک کلان شبکه (تاریخی)',
      is_latin_symbol: true,
      bias: 'bullish',
      status: 'failed',
      reference_level: 'ارزیابی تاریخی بهبود فعالیت شبکه (آزمایشی)',
      outcome_summary: 'عدم هم‌راستایی با رفتار واقعی بازار در بازه آزمایشی (۴٫۷٪-)',
    },
  ];

  fetchAnalystsData(): AnalystsPayload {
    const analystNames = new Map(this.analystDtos.map((dto) => [dto.id, dto.name]));
    const signals = this.signalDtos
      .map((dto) => toAnalystSignal(dto, analystNames))
      .sort((a, b) => Date.parse(b.timestampIso) - Date.parse(a.timestampIso));
    const analysts = this.analystDtos.map((dto) => toVirtualAnalyst(dto, signals));
    return { analysts, signals };
  }
}
