import { Service } from '@angular/core';

import { EngineCapability, ProductChannel } from '../models/home.model';

/** Route-scoped content provider for the FinLARES public landing page. */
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
        'افزایش دقت و شفافیت گزارش‌های تحلیلی',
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
      id: 'analysts',
      title: 'بازارکده سیگنال',
      description:
        'مشاهده پروفایل تحلیلگران، عملکرد تاریخی و جزئیات سیگنال‌های ثبت‌شده در بازارهای مختلف.',
      status: 'active',
      statusLabel: 'در دسترس',
      route: '/analysts',
      actionLabel: 'مشاهده تحلیلگران',
    },
    {
      id: 'feed',
      title: 'فید و مقالات تحلیلی',
      description:
        'تازه‌ترین اخبار بازار، یادداشت‌های تحلیلی و جمع‌بندی‌های اقتصادی دسته‌بندی‌شده.',
      status: 'active',
      statusLabel: 'در دسترس',
      route: '/feed',
      actionLabel: 'مشاهده مقالات',
    },
    {
      id: 'portfolio',
      title: 'پنل سبد سرمایه‌گذاری',
      description:
        'تنظیم پروفایل ریسک و دسترسی به ترکیب پیشنهادی دارایی‌ها از طریق پروفایل کاربر.',
      status: 'active',
      statusLabel: 'ویژه اعضا',
      route: '/profile',
      actionLabel: 'ورود به پروفایل',
    },
  ];

  readonly upcomingChannels: readonly ProductChannel[] = [
    {
      id: 'signal-marketplace',
      title: 'بازار مستقل سیگنال',
      description:
        'بستر کشف و مقایسه سیگنال‌های شفاف با امتیاز تناسب شخصی‌سازی‌شده (Fit Score) بر اساس پروفایل ریسک کاربر.',
      status: 'coming-soon',
      statusLabel: 'در حال توسعه',
    },
    {
      id: 'b2b-api',
      title: 'رابط برنامه‌نویسی هوش مالی (B2B API)',
      description:
        'دسترسی ساختاریافته به موتور تحلیل و راستی‌آزمایی FinLARES برای تیم‌ها، کارگزاری‌ها و نهادهای مالی.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/b2b',
      actionLabel: 'اطلاعات راهکار سازمانی',
    },
    {
      id: 'enterprise-solutions',
      title: 'راهکارهای سفارشی سازمانی',
      description:
        'پیاده‌سازی اختصاصی خط لوله شواهد، عامل‌های تخصصی و داشبوردهای مدیریتی متناسب با سیاست‌های هر سازمان.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/contact',
      actionLabel: 'تماس با تیم سازمانی',
    },
  ];
}
