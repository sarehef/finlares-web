export type FeedCategory = 'all' | 'بورس' | 'طلا و سکه' | 'ارز دیجیتال' | 'اقتصاد کلان';

export interface FeedArticle {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<FeedCategory, 'all'>;
  readonly excerpt: string;
  readonly publishedAtIso: string;
  readonly publishedAtLabel: string;
  readonly readMinutes: number;
  readonly author: string;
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
