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
  if (name.includes('FinLARES')) return 'FL';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '؟';
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}
