import { Service } from '@angular/core';

import { EngineCapability, ProductChannel } from '../models/home.model';

/** Route-scoped content provider for the FinLARES public landing page. */
@Service({ autoProvided: false })
export class HomeContent {
  readonly engineCapabilities: readonly EngineCapability[] = [
    {
      id: 'evidence',
      step: 1,
      title: 'موتور هوش مالی مشترک',
      technicalLabel: 'Financial Intelligence Engine',
      description:
        'یکپارچه‌سازی داده‌های بازار، شاخص‌ها، اخبار و محدودیت‌های سرمایه‌گذار به‌عنوان پایه مشترک تحلیل و تخصیص سبد.',
      highlights: [
        'تلفیق داده‌های قیمتی، شاخص‌های تکنیکال و جریان‌های کلان',
        'لحاظ کردن افق زمانی و سطح ریسک‌پذیری کاربر',
        'ثبت ردپای مستند و قابل بررسی برای هر خروجی',
      ],
    },
    {
      id: 'jev-verifier',
      step: 2,
      title: 'ارزیابی و اصلاح گام‌به‌گام استدلال',
      technicalLabel: 'Step-Level Reasoning Intervention · JEV Verifier',
      description:
        'ارزیابی و اصلاح گام‌به‌گام استدلال در تخصیص سبد پیش از انتشار تحلیل یا نمایش ترکیب دارایی‌ها.',
      highlights: [
        'بررسی انسجام بین شواهد ورودی و نتیجه‌گیری در هر گام',
        'شناسایی فرض‌های متناقض یا فاقد پشتوانه داده‌ای',
        'راستی‌آزمایی قیود سبد و افزایش دقت گزارش‌های تحلیلی',
      ],
    },
    {
      id: 'multi-agent',
      step: 3,
      title: 'میزگرد تصمیم‌گیری چندعاملی و داوری نهایی',
      technicalLabel: 'Multi-Agent Deliberation · LLM-as-a-Judge',
      description:
        'هم‌اندیشی عامل‌های Trader Agents، On-Chain Trader Agent و Economic Calendar Agent برای ارزیابی شرایط معاملاتی و تعیین حد سود (Take Profit) و حد ضرر (Stop Loss) با داوری نهایی LLM-as-a-Judge.',
      highlights: [
        'ارزیابی شرایط معاملاتی توسط Trader Agents، On-Chain Trader Agent و Economic Calendar Agent',
        'تعیین مستدل حد سود (Take Profit) و حد ضرر (Stop Loss)',
        'ارزیابی بی‌طرفانه دیدگاه‌ها و جمع‌بندی نهایی با LLM-as-a-Judge',
      ],
    },
  ];

  readonly activeChannels: readonly ProductChannel[] = [
    {
      id: 'analysts',
      title: 'بازارکده سیگنال',
      technicalLabel: 'B2C Signal Marketplace',
      description:
        'مشاهده پروفایل تحلیلگران، عملکرد تاریخی و مقایسه سیگنال‌ها بر اساس امتیاز تناسب اختصاصی سیگنال (Fit Score).',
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
      technicalLabel: 'B2C Subscription-Based Investment Intelligence',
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
      title: 'بازارکده سیگنال',
      technicalLabel: 'B2C Signal Marketplace',
      description:
        'بستر کشف و مقایسه سیگنال‌های شفاف با امتیاز تناسب اختصاصی سیگنال (Fit Score) بر اساس پروفایل ریسک کاربر.',
      status: 'coming-soon',
      statusLabel: 'در حال توسعه',
    },
    {
      id: 'b2b-api',
      title: 'رابط برنامه‌نویسی هوش مالی',
      technicalLabel: 'B2B Financial Intelligence API',
      description:
        'دسترسی ساختاریافته به موتور تحلیل و راستی‌آزمایی FinLARES برای تیم‌ها، کارگزاری‌ها و نهادهای مالی.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/b2b',
      actionLabel: 'اطلاعات راهکار سازمانی',
    },
    {
      id: 'enterprise-solutions',
      title: 'راهکارهای اختصاصی هوش مالی',
      technicalLabel: 'Customized Financial Intelligence Solutions',
      description:
        'پیاده‌سازی اختصاصی خط لوله شواهد، عامل‌های تخصصی و داشبوردهای مدیریتی متناسب با سیاست‌های هر سازمان.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/contact',
      actionLabel: 'تماس با تیم سازمانی',
    },
  ];
}
