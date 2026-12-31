import { Injectable } from '@angular/core';

import { CatalogCategory, CatalogItem, CatalogStage } from '../models/catalog.model';

/**
 * Static in-memory catalog of FinLARES MVP, Prototype, and PoC results.
 * Replace or extend entries here (or bind to a backend/JSON source later)
 * to showcase validated outputs in one place on the website.
 */
@Injectable()
export class CatalogData {
  readonly stages: readonly CatalogStage[] = ['all', 'mvp', 'prototype', 'poc'];

  readonly categories: readonly CatalogCategory[] = [
    'all',
    'هوش مصنوعی و راستی‌آزمایی',
    'بازارکده سیگنال',
    'مدیریت سبد و ریسک',
    'سرویس‌های داده و B2B',
  ];

  readonly items: readonly CatalogItem[] = [
    {
      id: 'jev-verifier-engine',
      code: 'MVP-01',
      title: 'موتور راستی‌آزمایی شواهد و اجماع چندعاملی (JEV)',
      stage: 'mvp',
      category: 'هوش مصنوعی و راستی‌آزمایی',
      statusLabel: 'آماده ارائه',
      updatedAtLabel: 'آذر ۱۴۰۵',
      summary:
        'نسخه اولیه خط لوله بررسی ادعاها و شواهد مالی با استفاده از چند عامل تحلیلی مجزا برای کاهش خطا و ثبت ردپای تصمیم‌گیری.',
      highlights: [
        'ثبت کامل منابع و استدلال هر خروجی پیش از نمایش نهایی',
        'تفکیک مراحل استخراج داده، راستی‌آزمایی و جمع‌بندی تحلیلی',
        'آماده اتصال به داشبورد داخلی و خروجی API سازمانی',
      ],
      metrics: [
        { label: 'پوشش سناریوهای آزمون', value: '۴۸ سناریو' },
        { label: 'زمان میانگین بررسی', value: '۴٫۲ ثانیه' },
      ],
      demoRoute: '/about',
      demoLabel: 'مشاهده سازوکار هسته',
    },
    {
      id: 'virtual-analysts-ledger',
      code: 'MVP-02',
      title: 'بازارکده سیگنال و دفترکل تغییرناپذیر تحلیلگران مجازی',
      stage: 'mvp',
      category: 'بازارکده سیگنال',
      statusLabel: 'نسخه آزمایشی فعال',
      updatedAtLabel: 'آذر ۱۴۰۵',
      summary:
        'پلتفرم نمایش شفاف سابقه سیگنال‌های موفق، ناموفق، اصلاح‌شده و لغوشده با مهر زمانی برای سنجش واقعی عملکرد تحلیلگران هوش مصنوعی.',
      highlights: [
        'ثبت غیرقابل‌تغییر تمام وضعیت‌های سیگنال بدون حذف موارد ناموفق',
        'محاسبه شاخص‌های عملکردی و نرخ موفقیت به‌تفکیک بازار',
        'درج برچسب تولیدشده توسط هوش مصنوعی و هشدار ریسک',
      ],
      metrics: [
        { label: 'تحلیلگر مجازی نمونه', value: '۶ پروفایل' },
        { label: 'نرخ ثبت وضعیت کامل', value: '۱۰۰٪' },
      ],
      demoRoute: '/analysts',
      demoLabel: 'باز کردن پیش‌نمایش',
    },
    {
      id: 'risk-assessment-flow',
      code: 'PRO-01',
      title: 'پرسش‌نامه هوشمند سنجش ریسک و پروفایل سرمایه‌گذار',
      stage: 'prototype',
      category: 'مدیریت سبد و ریسک',
      statusLabel: 'نمونه اولیه تعاملی',
      updatedAtLabel: 'آبان ۱۴۰۵',
      summary:
        'پروتوتایپ تعاملی ارزیابی ریسک‌پذیری کاربران خرد در بازارهای بورس، طلای آنلاین و رمزارز با دسته‌بندی کم‌ریسک، متعادل و پرریسک.',
      highlights: [
        'ذخیره‌سازی سمت کلاینت برای اتصال سریع به داشبورد سبد',
        'تفسیر شفاف نتیجه ارزیابی به زبان ساده فارسی',
        'قابلیت به‌روزرسانی وزن‌دهی سوالات بدون تغییر رابط کاربری',
      ],
      metrics: [
        { label: 'سطوح پروفایل ریسک', value: '۳ سطح' },
        { label: 'زمان تکمیل کاربر', value: '۲ دقیقه' },
      ],
      demoRoute: '/risk-assessment',
      demoLabel: 'اجرای پرسش‌نامه',
    },
    {
      id: 'portfolio-allocation-preview',
      code: 'PRO-02',
      title: 'داشبورد آزمایشی تخصیص سبد دارایی مبتنی بر پروفایل ریسک',
      stage: 'prototype',
      category: 'مدیریت سبد و ریسک',
      statusLabel: 'نمونه اولیه تعاملی',
      updatedAtLabel: 'آبان ۱۴۰۵',
      summary:
        'پیش‌نمایش بصری وزن‌دهی دارایی‌ها و سناریوهای پیشنهادی سبد سرمایه‌گذاری متناسب با نتیجه پرسش‌نامه ریسک کاربر.',
      highlights: [
        'هماهنگی مستقیم با پروفایل ذخیره‌شده کاربر در مرورگر',
        'نمایش ساختاردار درصد تخصیص و هشدارهای عدم مشاوره مالی',
        'طراحی واکنش‌گرا برای موبایل و دسکتاپ با اعداد فارسی',
      ],
      metrics: [
        { label: 'مدل‌های تخصیص نمونه', value: '۳ الگو' },
        { label: 'سازگاری نمایشگر', value: 'موبایل و وب' },
      ],
      demoRoute: '/portfolio',
      demoLabel: 'مشاهده داشبورد سبد',
    },
    {
      id: 'b2b-intelligence-api',
      code: 'MVP-03',
      title: 'سرویس API بر پایه توکن و پلاگین کپی‌تریدینگ سازمانی',
      stage: 'mvp',
      category: 'سرویس‌های داده و B2B',
      statusLabel: 'آماده دموی سازمانی',
      updatedAtLabel: 'آذر ۱۴۰۵',
      summary:
        'معماری و پیش‌نمایش سرویس API مصرفی بر پایه توکن و پلاگین کپی‌تریدینگ سازمانی برای کارگزاری‌ها، صرافی‌ها و پلتفرم‌های معاملاتی همراه با فرم ثبت درخواست دمو.',
      highlights: [
        'تفکیک شفاف قرارداد داده (DTO) برای اتصال به هسته‌های معاملاتی مختلف',
        'تعریف سناریوی پلاگین کپی‌تریدینگ کنترل‌شده ویژه پلتفرم‌های مالی',
        'مسیر ثبت درخواست همکاری و هماهنگی دموی فنی',
      ],
      metrics: [
        { label: 'سرویس‌های سازمانی', value: '۲ محصول' },
        { label: 'نوع قرارداد داده', value: 'REST / JSON' },
      ],
      demoRoute: '/b2b',
      demoLabel: 'مشاهده صفحه سازمانی',
    },
    {
      id: 'market-feed-curator',
      code: 'POC-01',
      title: 'پایشگر اخبار و دسته‌بندی تحلیلی فید بازار',
      stage: 'poc',
      category: 'هوش مصنوعی و راستی‌آزمایی',
      statusLabel: 'اثبات مفهوم (PoC)',
      updatedAtLabel: 'مهر ۱۴۰۵',
      summary:
        'آزمایش اولیه تجمیع، خلاصه‌سازی و دسته‌بندی موضوعی گزارش‌های اقتصادی و اخبار بازار در چهار حوزه اصلی سرمایه‌گذاری.',
      highlights: [
        'فیلتر موضوعی سریع برای بورس، طلای آنلاین، رمزارز و کلان',
        'برآورد زمان مطالعه و نمایش تاریخ شمسی استاندارد',
        'آماده اتصال به خط لوله جمع‌آوری داده زنده در فاز بعد',
      ],
      metrics: [
        { label: 'حوزه‌های تحت پوشش', value: '۴ دسته' },
        { label: 'آیتم نمونه فعلی', value: '۶ گزارش' },
      ],
      demoRoute: '/feed',
      demoLabel: 'مشاهده فید',
    },
  ];
}
