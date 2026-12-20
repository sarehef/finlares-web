import { Service } from '@angular/core';

import { EngineCapability, ProductChannel } from '../models/home.model';

/**
 * Route-scoped static content provider for the FinLARES public landing page.
 * Keeps copy and structured metadata out of templates.
 */
@Service({ autoProvided: false })
export class HomeContent {
  readonly engineCapabilities: readonly EngineCapability[] = [
    {
      id: 'evidence',
      step: 1,
      title: 'پردازش ساختاریافته شواهد مالی',
      description:
        'جمع‌آوری و یکپارچه‌سازی داده‌های بازار، شاخص‌ها، اخبار و محدودیت‌های سرمایه‌گذار پیش از هرگونه استدلال تحلیلی.',
      highlights: [
        'تلفیق داده‌های قیمتی، شاخص‌های تکنیکال و جریان‌های کلان',
        'لحاظ کردن افق زمانی و سطح ریسک‌پذیری کاربر',
        'ثبت ردپای مستند و قابل بررسی برای هر خروجی',
      ],
    },
    {
      id: 'jev-verifier',
      step: 2,
      title: 'راستی‌آزمایی و اصلاح استدلال',
      technicalLabel: 'JEV Verifier',
      description:
        'بررسی گام‌به‌گام سازگاری منطقی استدلال‌ها و اصلاح خطاها پیش از انتشار تحلیل یا پیشنهاد سبد.',
      highlights: [
        'ارزیابی انسجام بین شواهد ورودی و نتیجه‌گیری',
        'شناسایی فرض‌های متناقض یا فاقد پشتوانه داده‌ای',
        'کاهش ریسک خروجی‌های شتاب‌زده یا خطادار',
      ],
    },
    {
      id: 'multi-agent',
      step: 3,
      title: 'گفت‌وگوی چندعاملی و داوری نهایی',
      technicalLabel: 'Multi-Agent Deliberation',
      description:
        'هم‌اندیشی عامل‌های تخصصی تکنیکال، درون‌زنجیره‌ای و کلان اقتصادی با ارزیابی نهایی توسط LLM-as-a-Judge.',
      highlights: [
        'بررسی مسئله از سه زاویه مکمل تکنیکال، درون‌زنجیره‌ای و کلان',
        'ارزیابی بی‌طرفانه دیدگاه‌ها و جمع‌بندی نهایی با LLM-as-a-Judge',
        'ارائه خروجی شفاف به همراه دلایل موافق و مخالف',
      ],
    },
  ];

  readonly activeChannels: readonly ProductChannel[] = [
    {
      id: 'portfolio',
      title: 'اشتراک هوش سرمایه‌گذاری (B2C)',
      description:
        'پیش‌نمایش آزمایشی ترکیب و وزن دارایی‌های پیشنهادی متناسب با پروفایل ریسک شما به همراه هشدارهای ریسک.',
      status: 'active',
      statusLabel: 'فعال (آزمایشی)',
      route: '/portfolio',
      actionLabel: 'مشاهده سبد آزمایشی',
    },
    {
      id: 'analysts',
      title: 'تحلیلگران مجازی',
      description:
        'نمایش کامل، تغییرناپذیر و زمان‌بندی‌شده تاریخچه سیگنال‌ها (موفق، ناموفق، ویرایش‌شده و لغوشده) بدون گزینش.',
      status: 'active',
      statusLabel: 'فعال (آزمایشی)',
      route: '/analysts',
      actionLabel: 'ورود به تحلیلگران',
    },
    {
      id: 'risk-assessment',
      title: 'سنجش ریسک سرمایه‌گذار',
      description:
        'پرسشنامه تعاملی برای تعیین پروفایل ریسک (کم، متوسط یا زیاد) و شخصی‌سازی پیش‌نمایش سبد.',
      status: 'active',
      statusLabel: 'فعال (آزمایشی)',
      route: '/risk-assessment',
      actionLabel: 'شروع سنجش ریسک',
    },
  ];

  readonly upcomingChannels: readonly ProductChannel[] = [
    {
      id: 'signal-marketplace',
      title: 'بازار مستقل سیگنال',
      description:
        'بستر کشف و مقایسه سیگنال‌های شفاف با امتیاز تناسب شخصی‌سازی‌شده (Fit Score) بر اساس پروفایل ریسک کاربر.',
      status: 'coming-soon',
      statusLabel: 'به‌زودی (فاز ۳–۴)',
    },
    {
      id: 'b2b-api',
      title: 'رابط برنامه‌نویسی هوش مالی (B2B API)',
      description:
        'دسترسی ساختاریافته به موتور تحلیل و راستی‌آزمایی FinLARES برای تیم‌ها، کارگزاری‌ها و نهادهای مالی.',
      status: 'coming-soon',
      statusLabel: 'به‌زودی (فاز ۳–۴)',
      route: '/b2b',
      actionLabel: 'اطلاعات راهکار سازمانی',
    },
    {
      id: 'enterprise-solutions',
      title: 'راهکارهای سفارشی سازمانی',
      description:
        'پیاده‌سازی اختصاصی خط لوله شواهد، عامل‌های تخصصی و داشبوردهای مدیریتی متناسب با سیاست‌های هر سازمان.',
      status: 'coming-soon',
      statusLabel: 'به‌زودی (فاز ۳–۴)',
      route: '/b2b',
      actionLabel: 'ثبت درخواست همکاری',
    },
  ];
}
