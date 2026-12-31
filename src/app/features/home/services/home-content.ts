import { Service } from '@angular/core';

import { EngineCapability, ProductChannel } from '../models/home.model';

/** Route-scoped content provider for shared platform narrative and active product cards. */
@Service({ autoProvided: false })
export class HomeContent {
  readonly engineCapabilities: readonly EngineCapability[] = [
    {
      id: 'evidence',
      step: 1,
      title: 'تحلیل یکپارچه داده‌های بازار و شرایط شما',
      description:
        'داده‌های قیمتی، شاخص‌های بازار و جریان اخبار در کنار افق زمانی و سطح ریسک‌پذیری شما به‌صورت یکپارچه بررسی می‌شوند.',
      highlights: [
        'تلفیق داده‌های قیمتی، شاخص‌های مالی و رویدادهای کلان',
        'تطبیق تحلیل با افق زمانی و تحمل ریسک هر کاربر',
        'ثبت مستند و شفاف مسیر هر پیشنهاد پیش از نمایش',
      ],
    },
    {
      id: 'jev-verifier',
      step: 2,
      title: 'راستی‌آزمایی گام‌به‌گام استدلال',
      description:
        'هر گام تحلیل پیش از انتشار با شواهد بازار و محدودیت‌های سبد شما سنجیده می‌شود تا فرض‌های متناقض یا بی‌اساس حذف شوند.',
      highlights: [
        'بررسی سازگاری نتیجه‌گیری با داده‌های واقعی بازار',
        'شناسایی و اصلاح خودکار تناقض‌های منطقی در تحلیل',
        'کنترل دقیق وزن دارایی‌ها و محدودیت‌های ریسک سبد',
      ],
    },
    {
      id: 'multi-agent',
      step: 3,
      title: 'هم‌اندیشی چنددیدگاهی و جمع‌بندی نهایی',
      technicalLabel: 'Agentic AI',
      description:
        'عامل‌های تخصصی هوش مصنوعی از زوایای مختلف (روند قیمتی، شرایط کلان و مدیریت ریسک) بازار را بررسی می‌کنند تا نقاط ورود، حد سود و حد ضرر به‌شکل مستدل مشخص شوند.',
      highlights: [
        'بررسی هم‌زمان روندهای قیمتی، رویدادهای اقتصادی و ریسک بازار',
        'تعیین شفاف حد سود، حد ضرر و نسبت ریسک به ریوارد',
        'جمع‌بندی بی‌طرفانه دیدگاه‌ها برای تصمیمی روشن و قابل بررسی',
      ],
    },
  ];

  readonly activeChannels: readonly ProductChannel[] = [
    {
      id: 'analysts',
      title: 'بازارکده سیگنال',
      description:
        'مقایسه کارنامه شفاف تحلیلگران، بررسی کامل سیگنال‌های موفق و ناموفق و انتخاب هوشمندانه بر اساس امتیاز تناسب با ریسک شما.',
      status: 'active',
      statusLabel: 'در دسترس',
      route: '/analysts',
      actionLabel: 'ورود به بازارکده',
    },
    {
      id: 'portfolio',
      title: 'سبد هوشمند و ریسک‌سنجی',
      description:
        'پاسخ به پرسشنامه ریسک‌سنجی و مشاهده ترکیب پیشنهادی دارایی‌ها متناسب با افق سرمایه‌گذاری و میزان تحمل نوسان شما.',
      status: 'active',
      statusLabel: 'در دسترس',
      route: '/portfolio',
      actionLabel: 'مشاهده سبد هوشمند',
    },
    {
      id: 'feed',
      title: 'فید و مقالات تحلیلی',
      description:
        'تازه‌ترین اخبار بازار، خلاصه‌های اقتصادی و یادداشت‌های تحلیلی دسته‌بندی‌شده برای بورس، طلا و رمزارز.',
      status: 'active',
      statusLabel: 'در دسترس',
      route: '/feed',
      actionLabel: 'مطالعه مقالات',
    },
  ];

  readonly upcomingChannels: readonly ProductChannel[] = [
    {
      id: 'b2b-api',
      title: 'سرویس API هوش مالی سازمانی (بر پایه توکن)',
      technicalLabel: 'Token-Based Agentic AI API',
      description:
        'دسترسی ساختاریافته به هسته تحلیل، راستی‌آزمایی JEV و تخصیص سبد برای کارگزاری‌ها، صرافی‌ها، صندوق‌ها و فین‌تک‌ها.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/b2b',
      actionLabel: 'مشاهده جزئیات سازمانی',
    },
    {
      id: 'enterprise-copy-plugin',
      title: 'پلاگین کپی‌تریدینگ سازمانی',
      technicalLabel: 'Enterprise Copy-Trading Plugin',
      description:
        'افزودن قابلیت کپی‌تریدینگ هوشمند و مدیریت خودکار ریسک به پلتفرم‌های معاملاتی و مالی (مانند کرسی) از طریق پلاگین آماده.',
      status: 'coming-soon',
      statusLabel: 'سرویس سازمانی',
      route: '/b2b',
      actionLabel: 'درخواست دمو سازمانی',
    },
    {
      id: 'copy-trader-retail',
      title: 'کپی‌تریدر هوشمند کاربران فردی',
      technicalLabel: 'Risk-Controlled Copy Trading',
      description:
        'اتصال کنترل‌شده به استراتژی‌های منتخب با سقف افت سرمایه، مدیریت حجم خودکار و امکان توقف لحظه‌ای.',
      status: 'coming-soon',
      statusLabel: 'در حال توسعه',
      route: '/copy-trader',
      actionLabel: 'آشنایی با کپی‌تریدر',
    },
  ];
}
