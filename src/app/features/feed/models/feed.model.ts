export type FeedCategory = 'all' | 'بورس' | 'طلای آنلاین' | 'رمزارز' | 'اقتصاد کلان';

export type FeedContentType =
  | 'all'
  | 'گزارش تحلیلی'
  | 'تحلیل بنیادی'
  | 'تحلیل تکنیکال'
  | 'یادداشت بازار';

export type FeedSortOption = 'newest' | 'oldest' | 'shortest' | 'longest';

export type FeedReadTimeFilter = 'all' | 'short' | 'medium' | 'long';

export interface FeedArticle {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: Exclude<FeedCategory, 'all'>;
  readonly contentType: Exclude<FeedContentType, 'all'>;
  readonly excerpt: string;
  readonly content: readonly string[];
  readonly keyTakeaways: readonly string[];
  readonly tags: readonly string[];
  readonly publishedAtIso: string;
  readonly publishedAtLabel: string;
  readonly readMinutes: number;
  readonly author: string;
  readonly authorInitials: string;
  readonly imageUrl: string;
  readonly bannerUrl: string;
  readonly imageAlt: string;
}

export interface CategoryMedia {
  readonly imageUrl: string;
  readonly bannerUrl: string;
  readonly altPrefix: string;
}

export function getCategoryMedia(category: Exclude<FeedCategory, 'all'>): CategoryMedia {
  switch (category) {
    case 'بورس':
      return {
        imageUrl: 'assets/images/feed/cover-bourse.png',
        bannerUrl: 'assets/images/feed/banner-bourse.png',
        altPrefix: 'تصویر تحلیلی بازار سرمایه و بورس',
      };
    case 'طلای آنلاین':
      return {
        imageUrl: 'assets/images/feed/cover-gold.png',
        bannerUrl: 'assets/images/feed/cover-gold.png',
        altPrefix: 'تصویر تحلیلی طلای آنلاین و انس جهانی',
      };
    case 'رمزارز':
      return {
        imageUrl: 'assets/images/feed/cover-crypto.png',
        bannerUrl: 'assets/images/feed/cover-crypto.png',
        altPrefix: 'تصویر تحلیلی بازار دارایی‌های دیجیتال',
      };
    case 'اقتصاد کلان':
      return {
        imageUrl: 'assets/images/feed/cover-macro.png',
        bannerUrl: 'assets/images/feed/cover-macro.png',
        altPrefix: 'تصویر تحلیلی اقتصاد کلان و سیاست پولی',
      };
  }
}

const persianDateFormatter = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

export function formatPersianDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return persianDateFormatter.format(date);
}

export function getCategoryKey(
  category: Exclude<FeedCategory, 'all'>,
): 'bourse' | 'gold' | 'crypto' | 'macro' {
  switch (category) {
    case 'بورس':
      return 'bourse';
    case 'طلای آنلاین':
      return 'gold';
    case 'رمزارز':
      return 'crypto';
    case 'اقتصاد کلان':
      return 'macro';
  }
}

export function getAuthorInitials(name: string): string {
  if (name.includes('FinLARES') || name.includes('فین‌لارس')) return 'FL';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '؟';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}
