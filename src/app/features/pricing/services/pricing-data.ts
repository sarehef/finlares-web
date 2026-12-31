import { Injectable } from '@angular/core';

import {
  CommercialChannel,
  ComparisonRow,
  SubscriptionPlan,
} from '../models/pricing.model';

/**
 * In-memory pricing & commercial model data derived from the FinLARES business plan.
 * Replace with an HTTP adapter once backend pricing endpoints are available.
 */
@Injectable()
export class PricingData {
  readonly subscriptionPlans: readonly SubscriptionPlan[] = [
    {
      id: 'monthly',
      name: 'ماهانه',
      durationLabel: '۱ ماهه',
      totalPriceToman: 690_000,
      monthlyEquivalentToman: 690_000,
      features: ['ارزیابی ریسک سرمایه‌گذاری', 'دسترسی به تحلیل‌های هوش مالی'],
      ctaLabel: 'شروع ارزیابی ریسک',
      ctaRoute: '/risk-assessment',
    },
    {
      id: 'quarterly',
      name: 'سه‌ماهه',
      durationLabel: '۳ ماهه',
      totalPriceToman: 1_860_000,
      monthlyEquivalentToman: 620_000,
      discountBadge: '۱۰٪ تخفیف',
      recommendedBadge: 'پیشنهاد شده',
      recommended: true,
      features: ['ارزیابی ریسک سرمایه‌گذاری', 'دسترسی به تحلیل‌های هوش مالی'],
      ctaLabel: 'شروع ارزیابی ریسک',
      ctaRoute: '/risk-assessment',
    },
    {
      id: 'semiannual',
      name: 'شش‌ماهه',
      durationLabel: '۶ ماهه',
      totalPriceToman: 3_500_000,
      monthlyEquivalentToman: 583_000,
      discountBadge: '۱۵٪ تخفیف',
      highlightBadge: 'اقتصادی‌ترین',
      highlighted: true,
      features: ['ارزیابی ریسک سرمایه‌گذاری', 'دسترسی به تحلیل‌های هوش مالی'],
      ctaLabel: 'شروع ارزیابی ریسک',
      ctaRoute: '/risk-assessment',
    },
  ];

  readonly commercialChannels: readonly CommercialChannel[] = [
    {
      id: 'marketplace',
      audience: 'C2B',
      englishName: 'Signal Marketplace',
      title: 'بازارگاه سیگنال‌های مالی',
      rateDisplay: '۱۵٪',
      rateCaption: 'کارمزد از هر تراکنش',
      noteParts: [{ text: 'وابسته به حدنصاب عملکرد تحلیلگر' }],
      phaseLabel: 'مرحله ۳ (آزمایشی) و ۴ (تجاری)',
      ctaLabel: 'مشاهده بازارکده سیگنال',
      ctaRoute: '/analysts',
    },
    {
      id: 'api',
      audience: 'B2B',
      englishName: 'Financial Intelligence API',
      title: 'رابط برنامه‌نویسی هوش مالی',
      rateDisplay: '۱.۳×',
      rateCaption: 'هزینه مستقیم پردازش مدل',
      noteParts: [
        { text: 'مدل مصرفی (' },
        { text: 'Pay-as-you-go', ltr: true },
        { text: ') + هزینه ثابت سازمانی' },
      ],
      phaseLabel: 'مرحله ۳ (آزمایشی) و ۴ (تجاری)',
      ctaLabel: 'درخواست همکاری سازمانی',
      ctaRoute: '/b2b',
    },
    {
      id: 'custom',
      audience: 'B2B',
      englishName: 'Customized Solutions',
      title: 'راهکارهای اختصاصی هوش مالی',
      rateDisplay: 'قراردادی',
      rateCaption: 'استعلام سفارشی',
      noteParts: [
        { text: 'طراحی، پیاده‌سازی و نگهداری مستمر با ' },
        { text: 'SLA', ltr: true },
      ],
      phaseLabel: 'مرحله ۴ (تجاری)',
      ctaLabel: 'تماس برای استعلام پروژه',
      ctaRoute: '/b2b',
    },
  ];

  readonly comparisonRows: readonly ComparisonRow[] = [
    {
      id: 'subscription',
      channel: 'سرویس اشتراکی هوش سرمایه‌گذاری',
      audience: 'C2B',
      revenueModel: 'اشتراک دوره‌ای',
      baseRate: 'از ۶۹۰٬۰۰۰ تومان / ماه',
      phasePrefix: 'مرحله ۱',
      phaseCode: 'MVP',
      phaseTone: 'teal',
    },
    {
      id: 'marketplace',
      channel: 'بازارگاه سیگنال‌های مالی',
      audience: 'C2B',
      revenueModel: 'کارمزد تراکنش',
      baseRate: '۱۵٪ از هر تراکنش',
      phasePrefix: 'مرحله ۳ و ۴',
      phaseTone: 'neutral',
    },
    {
      id: 'api',
      channel: 'رابط برنامه‌نویسی هوش مالی',
      audience: 'B2B',
      revenueModel: 'مصرفی + هزینه ثابت سازمانی',
      baseRate: '۱.۳× هزینه مستقیم پردازش',
      phasePrefix: 'مرحله ۳ و ۴',
      phaseTone: 'neutral',
    },
    {
      id: 'custom',
      channel: 'راهکارهای اختصاصی هوش مالی',
      audience: 'B2B',
      revenueModel: 'قرارداد پروژه و نگهداری',
      baseRate: 'استعلام سفارشی',
      phasePrefix: 'مرحله ۴',
      phaseTone: 'gold',
    },
  ];
}

