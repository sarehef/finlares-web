import { Service } from '@angular/core';

import {
  EngineCapability,
  LedgerSampleRow,
  NarrativeStep,
  ProductChannel,
  RiskPreset,
  SolutionPathway,
} from '../models/home.model';

/** Route-scoped content provider for shared platform narrative and active product cards. */
@Service({ autoProvided: false })
export class HomeContent {
  readonly narrativeSteps: readonly NarrativeStep[] = [
    {
      id: 'step-01',
      indexLabel: '۰۱ • نقطه شروع',
      title: 'نمی‌دونی با پولات چیکار کنی؟',
      description:
        'وسط این‌همه نوسان قیمت، بین ترس از تورم و ترس از ضرر موندن طبیعی است. قدم اول قبل از خرید و فروش، این است که بدانی کجای راه ایستاده‌ای.',
      visualId: 'inflation-anchor',
      accent: 'teal',
      cardTitle: 'قدرت خرید در گذر زمان',
      cardSubtitle: 'تورم و نوسان بازار',
      ctaLabel: 'شروع مسیر',
      ctaFragment: 'step-02',
      isHeroTitle: true,
    },
    {
      id: 'step-02',
      indexLabel: '۰۲ • ریشه دغدغه',
      title: 'چرا سرمایه‌گذاری‌های قبلی آن‌طور که می‌خواستی پیش نرفت؟',
      description:
        'شنیده‌ها، تصمیم‌های لحظه‌ای و دنبال‌کردن پیشنهادهای عمومی، معمولاً به ورود دیرهنگام و ضررهای فرسایشی ختم می‌شود. مشکل لزوماً «بازار» نیست؛ نبودن یک چارچوب روشن برای تصمیم‌گیری است.',
      visualId: 'past-mistakes',
      accent: 'sage',
      cardTitle: 'دو شیوه تصمیم‌گیری',
      cardSubtitle: 'از واکنش تا تصمیم‌گیری منظم',
      reversed: true,
    },
    {
      id: 'step-03',
      indexLabel: '۰۳ • راه‌حل اصلی',
      title: 'راه‌حل ما حدس‌زدن یک سهم طلایی نیست؛ سبدچینی هوشمند است',
      description:
        'فین‌لارس به‌جای تکیه بر تک‌پیشنهادهای پراکنده، داده‌های بازار و اخبار روز را کنار هم می‌گذارد تا تصویری متوازن از دارایی‌ها بسازد و ریسک را در کل سبد پخش کند.',
      visualId: 'smart-portfolio',
      accent: 'gold',
      cardTitle: 'ترکیب یک سبد متوازن',
      cardSubtitle: 'پخش ریسک بین دارایی‌ها',
      ctaLabel: 'آشنایی با سبد هوشمند',
      ctaRoute: '/portfolio',
    },
    {
      id: 'step-04',
      indexLabel: '۰۴ • تمایز واقعی',
      title: 'سبد تو نباید کپی سبد دیگران باشد',
      description:
        'هدف مالی، افق زمانی و تحمل ریسک هرکس متفاوت است. ما بر اساس شخصیت سرمایه‌گذاری خودت، ترکیب سبد و حدود ریسک را دقیقاً برای تو تنظیم می‌کنیم.',
      visualId: 'personalization',
      accent: 'burgundy',
      cardTitle: 'سبد بر اساس میزان ریسک',
      cardSubtitle: 'ترکیب پیشنهادی دارایی‌ها',
      ctaLabel: 'تست ریسک‌سنجی',
      ctaRoute: '/risk-assessment',
      reversed: true,
    },
    {
      id: 'step-05',
      indexLabel: '۰۵ • شفافیت کامل',
      title: 'قبل از اعتماد، کارنامه واقعی را ببین',
      description:
        'همه تحلیل‌ها و پیشنهادها با تاریخ ثبت و نتیجه واقعی (موفق، ناموفق و اصلاح‌شده) نمایش داده می‌شوند تا بدون پنهان‌کاری و با آگاهی کامل تصمیم بگیری.',
      visualId: 'transparent-ledger',
      accent: 'burgundy',
      cardTitle: 'کارنامه پیشنهادها',
      cardSubtitle: 'تاریخ ثبت و نتیجه',
      ctaLabel: 'مشاهده بازارکده',
      ctaRoute: '/analysts',
    },
  ];

  readonly riskPresets: readonly RiskPreset[] = [
    { id: 'low', label: 'کم‌ریسک', bourse: 15, gold: 25, fixedIncome: 60 },
    { id: 'balanced', label: 'متعادل', bourse: 45, gold: 25, fixedIncome: 30 },
    { id: 'high', label: 'پرریسک', bourse: 70, gold: 20, fixedIncome: 10 },
  ];

  readonly ledgerSampleRows: readonly LedgerSampleRow[] = [
    {
      id: 'balanced-basket',
      name: 'سبد متوازن',
      date: '۱۴۰۳/۰۷/۱۲',
      outcome: 'success',
      outcomeLabel: 'موفق',
    },
    {
      id: 'gold-fund',
      name: 'صندوق طلا',
      date: '۱۴۰۳/۰۷/۲۰',
      outcome: 'failed',
      outcomeLabel: 'ناموفق',
    },
    {
      id: 'equity-basket',
      name: 'سبد سهام',
      date: '۱۴۰۳/۰۸/۰۳',
      outcome: 'adjusted',
      outcomeLabel: 'اصلاح‌شده',
    },
  ];

  readonly solutionPathways: readonly SolutionPathway[] = [
    {
      id: 'smart-portfolio',
      title: 'سبدچینی هوشمند',
      description: 'استفاده مستقیم از پلتفرم برای ریسک‌سنجی و ساخت سبد اختصاصی.',
      route: '/risk-assessment',
      actionLabel: 'شروع ریسک‌سنجی',
      tint: 'gold',
      icon: 'portfolio',
    },
    {
      id: 'signal-marketplace',
      title: 'بازارکده سیگنال',
      description: 'خرید تکی سیگنال از تحلیلگران مختلف با کارنامه شفاف و امتیاز تناسب با ریسک شما.',
      route: '/analysts',
      actionLabel: 'ورود به بازارکده',
      tint: 'teal',
      icon: 'signals',
    },
    {
      id: 'enterprise-api',
      title: 'راهکار سازمانی و API',
      description: 'اتصال کسب‌وکارها و پلتفرم‌ها (مانند کرسی) به API هوش مالی و پلاگین کپی‌تریدینگ سازمانی.',
      route: '/b2b',
      actionLabel: 'درخواست همکاری',
      tint: 'slate',
      icon: 'enterprise',
    },
    {
      id: 'copy-trader',
      title: 'کپی‌تریدر هوشمند',
      description: 'دنبال‌کردن کنترل‌شده استراتژی‌های منتخب با سقف افت سرمایه و مدیریت ریسک.',
      route: '/copy-trader',
      actionLabel: 'مشاهده استراتژی‌ها',
      tint: 'burgundy',
      icon: 'copy',
    },
  ];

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
