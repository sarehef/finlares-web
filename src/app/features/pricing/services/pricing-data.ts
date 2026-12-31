import { Injectable } from '@angular/core';

import {
  BillingCycleId,
  BillingCycleOption,
  FlexibleOffering,
  SubscriptionTier,
} from '../models/pricing.model';

/**
 * In-memory user-facing pricing data for FinLARES tiered subscriptions,
 * single-signal marketplace access, and enterprise offerings.
 */
@Injectable()
export class PricingData {
  readonly billingCycles: readonly BillingCycleOption[] = [
    {
      id: 'monthly',
      label: 'ماهانه',
      months: 1,
      durationLabel: '۱ ماهه',
      discountPercent: 0,
    },
    {
      id: 'quarterly',
      label: 'سه‌ماهه',
      months: 3,
      durationLabel: '۳ ماهه',
      discountPercent: 10,
      discountBadge: '۱۰٪ تخفیف',
    },
    {
      id: 'semiannual',
      label: 'شش‌ماهه',
      months: 6,
      durationLabel: '۶ ماهه',
      discountPercent: 15,
      discountBadge: '۱۵٪ تخفیف',
    },
  ];

  readonly subscriptionTiers: readonly SubscriptionTier[] = [
    {
      id: 'basic',
      name: 'پایه',
      tagline: 'شروع منظم سرمایه‌گذاری متناسب با پروفایل ریسک شما',
      baseMonthlyToman: 690_000,
      features: [
        { id: 'risk-portfolio', label: 'ارزیابی ریسک و پیشنهاد سبد شخصی', included: true },
        { id: 'market-analysis', label: 'گزارش‌های تحلیلی و پایش روزانه بازار', included: true },
        { id: 'fit-score', label: 'امتیاز تناسب اختصاصی سیگنال‌ها با سبد شما', included: false },
        { id: 'alerts-telegram', label: 'هشدار بازتعادل سبد و اتصال به ربات تلگرام', included: false },
        { id: 'custom-reports', label: 'بازبینی دوره‌ای سبد و گزارش تحلیلی سفارشی', included: false },
        { id: 'consultation', label: 'جلسات مشاوره اختصاصی سرمایه‌گذاری', included: false },
        { id: 'priority-support', label: 'پشتیبانی اختصاصی و دسترسی زودهنگام', included: false },
      ],
    },
    {
      id: 'pro',
      name: 'حرفه‌ای',
      tagline: 'تحلیل عمیق‌تر بازار و سنجش تناسب سیگنال‌ها با سبد شما',
      baseMonthlyToman: 1_290_000,
      recommendedBadge: 'پیشنهاد ویژه',
      recommended: true,
      features: [
        { id: 'risk-portfolio', label: 'ارزیابی ریسک و پیشنهاد سبد شخصی', included: true },
        { id: 'market-analysis', label: 'گزارش‌های تحلیلی و پایش روزانه بازار', included: true },
        { id: 'fit-score', label: 'امتیاز تناسب اختصاصی سیگنال‌ها با سبد شما', included: true },
        { id: 'alerts-telegram', label: 'هشدار بازتعادل سبد و اتصال به ربات تلگرام', included: true },
        { id: 'custom-reports', label: 'بازبینی دوره‌ای سبد و گزارش تحلیلی سفارشی', included: false },
        { id: 'consultation', label: 'جلسات مشاوره اختصاصی سرمایه‌گذاری', included: false },
        { id: 'priority-support', label: 'پشتیبانی اختصاصی و دسترسی زودهنگام', included: false },
      ],
    },
    {
      id: 'platinum',
      name: 'پلاتینیوم',
      tagline: 'همراهی کامل هوش مالی همراه با مشاوره‌های اختصاصی',
      baseMonthlyToman: 2_490_000,
      highlightBadge: 'مشاوره اختصاصی',
      highlighted: true,
      features: [
        { id: 'risk-portfolio', label: 'ارزیابی ریسک و پیشنهاد سبد شخصی', included: true },
        { id: 'market-analysis', label: 'گزارش‌های تحلیلی و پایش روزانه بازار', included: true },
        { id: 'fit-score', label: 'امتیاز تناسب اختصاصی سیگنال‌ها با سبد شما', included: true },
        { id: 'alerts-telegram', label: 'هشدار بازتعادل سبد و اتصال به ربات تلگرام', included: true },
        { id: 'custom-reports', label: 'بازبینی دوره‌ای سبد و گزارش تحلیلی سفارشی', included: true },
        { id: 'consultation', label: 'جلسات مشاوره اختصاصی سرمایه‌گذاری', included: true },
        { id: 'priority-support', label: 'پشتیبانی اختصاصی و دسترسی زودهنگام', included: true },
      ],
    },
  ];

  readonly flexibleOfferings: readonly FlexibleOffering[] = [
    {
      id: 'marketplace',
      audienceLabel: 'کاربران فردی',
      title: 'خرید تکی سیگنال',
      pricingHeadline: 'پرداخت به‌ازای هر سیگنال',
      pricingSubline: 'بدون نیاز به اشتراک دوره‌ای',
      description:
        'سابقه کامل و شفاف تحلیلگران را بررسی کنید، امتیاز تناسب هر سیگنال را با شرایط خودتان بسنجید و فقط سیگنال‌های منتخب را تهیه کنید.',
      ctaLabel: 'ورود به بازارکده سیگنال',
      ctaRoute: '/analysts',
    },
    {
      id: 'api',
      audienceLabel: 'سازمان‌ها و نهادهای مالی',
      title: 'API هوش مالی بر پایه توکن',
      pricingHeadline: 'تعرفه مصرفی بر پایه توکن',
      pricingSubline: 'همراه با توافق‌نامه سطح سرویس (SLA)',
      description:
        'اتصال مستقیم کارگزاری‌ها، صرافی‌ها، صندوق‌ها و فین‌تک‌ها به هسته هوش مالی فین‌لارس برای دریافت تحلیل‌های ساختاریافته و تخصیص سبد.',
      ctaLabel: 'درخواست دمو و استعلام',
      ctaRoute: '/b2b',
    },
    {
      id: 'copy-plugin',
      audienceLabel: 'پلتفرم‌های معاملاتی',
      title: 'پلاگین کپی‌تریدینگ سازمانی',
      pricingHeadline: 'یکپارچه‌سازی و پشتیبانی اختصاصی',
      pricingSubline: 'قابل نصب روی پلتفرم‌های مالی و معاملاتی',
      description:
        'ارائه قابلیت کپی‌تریدینگ هوشمند و مدیریت خودکار ریسک درون بستر سازمان شما (مانند پلتفرم‌های واسطی چون کرسی) با کمترین پیچیدگی فنی.',
      ctaLabel: 'درخواست دمو و همکاری',
      ctaRoute: '/b2b',
    },
  ];

  getCycle(id: BillingCycleId): BillingCycleOption {
    return this.billingCycles.find((c) => c.id === id) ?? this.billingCycles[0];
  }

  computeTotalPriceToman(tier: SubscriptionTier, cycle: BillingCycleOption): number {
    const raw = tier.baseMonthlyToman * cycle.months * (1 - cycle.discountPercent / 100);
    return Math.round(raw / 10_000) * 10_000;
  }
}
