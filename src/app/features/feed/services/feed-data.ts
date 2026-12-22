import { Service } from '@angular/core';

import { FeedArticle, FeedCategory, formatPersianDate } from '../models/feed.model';

/** Route-scoped market news and analytical articles provider. */
@Service({ autoProvided: false })
export class FeedData {
  readonly categories: readonly FeedCategory[] = [
    'all',
    'بورس',
    'طلا و سکه',
    'ارز دیجیتال',
    'اقتصاد کلان',
  ];

  readonly articles: readonly FeedArticle[] = [
    {
      id: 'feed-101',
      title: 'بررسی جریان نقدینگی در صنایع بزرگ‌مقیاس بورس',
      category: 'بورس',
      excerpt:
        'تحلیل رفتار حجم معاملات و ورود پول حقیقی به گروه فلزات اساسی، پالایشی و بانکی طی هفته گذشته.',
      publishedAtIso: '2026-12-20T09:30:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-20T09:30:00+03:30'),
      readMinutes: 4,
      author: 'تحریریه تحلیلی FinLARES',
    },
    {
      id: 'feed-102',
      title: 'همبستگی انس جهانی طلا و صندوق‌های طلای داخلی',
      category: 'طلا و سکه',
      excerpt:
        'مقایسه حباب قیمتی صندوق‌های پشتوانه طلا با روند نرخ ارز و انتظارات تورمی در افق میان‌مدت.',
      publishedAtIso: '2026-12-19T14:15:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-19T14:15:00+03:30'),
      readMinutes: 5,
      author: 'کیان فرهادی',
    },
    {
      id: 'feed-103',
      title: 'پایش رژیم نوسان شبکه در بازار دارایی‌های دیجیتال',
      category: 'ارز دیجیتال',
      excerpt:
        'نگاهی به شاخص‌های نقدینگی درون‌زنجیره‌ای و نسبت ریسک کوتاه‌مدت در صرافی‌های جهانی.',
      publishedAtIso: '2026-12-18T17:00:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-18T17:00:00+03:30'),
      readMinutes: 6,
      author: 'نگار شریفی',
    },
    {
      id: 'feed-104',
      title: 'اثر نرخ بهره بین‌بانکی بر بازده صندوق‌های درآمد ثابت',
      category: 'اقتصاد کلان',
      excerpt:
        'بررسی مسیر سیاستی بانک مرکزی و نحوه تنظیم وزن ابزارهای کم‌ریسک در سبدهای محافظه‌کارانه.',
      publishedAtIso: '2026-12-16T11:20:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-16T11:20:00+03:30'),
      readMinutes: 4,
      author: 'تحریریه تحلیلی FinLARES',
    },
    {
      id: 'feed-105',
      title: 'نقش تایید چندمرحله‌ای استدلال در تحلیل گزارش‌های مالی',
      category: 'بورس',
      excerpt:
        'چگونه تطبیق متقابل شواهد بنیادی و نموداری باعث کاهش خطای تصمیم‌گیری در دوره‌های پرنوسان می‌شود.',
      publishedAtIso: '2026-12-14T10:00:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-14T10:00:00+03:30'),
      readMinutes: 5,
      author: 'آرش رادمنش',
    },
    {
      id: 'feed-106',
      title: 'چشم‌انداز شاخص دلار و پیامد آن برای کامودیتی‌ها',
      category: 'اقتصاد کلان',
      excerpt:
        'تحلیل سناریوهای نرخ تورم جهانی و بازتاب آن در قیمت فلزات اساسی و انرژی.',
      publishedAtIso: '2026-12-12T16:40:00+03:30',
      publishedAtLabel: formatPersianDate('2026-12-12T16:40:00+03:30'),
      readMinutes: 5,
      author: 'سارا کریمی',
    },
  ];
}
