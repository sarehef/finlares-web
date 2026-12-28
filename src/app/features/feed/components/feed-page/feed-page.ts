import { Component, ElementRef, computed, inject, viewChild } from '@angular/core';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  FeedCategory,
  FeedContentType,
  FeedReadTimeFilter,
  FeedSortOption,
} from '../../models/feed.model';
import { FeedStore } from '../../services/feed-store';
import { ArticleCard } from '../article-card/article-card';

interface SelectOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

type PaginationToken = number | 'ellipsis-start' | 'ellipsis-end';

/** Marketplace-style paginated Feed & Articles page (`/feed`). */
@Component({
  selector: 'app-feed-page',
  imports: [ArticleCard, EmptyState, FaNumberPipe],
  templateUrl: './feed-page.html',
  styleUrl: './feed-page.scss',
})
export default class FeedPage {
  protected readonly store = inject(FeedStore);
  private readonly gridSection = viewChild<ElementRef<HTMLElement>>('articlesGridSection');

  protected readonly sortOptions: readonly SelectOption<FeedSortOption>[] = [
    { value: 'newest', label: 'جدیدترین' },
    { value: 'oldest', label: 'قدیمی‌ترین' },
    { value: 'shortest', label: 'کوتاه‌ترین مطالعه' },
    { value: 'longest', label: 'طولانی‌ترین مطالعه' },
  ];

  protected readonly readTimeOptions: readonly SelectOption<FeedReadTimeFilter>[] = [
    { value: 'all', label: 'همه' },
    { value: 'short', label: 'کوتاه (تا ۴ دقیقه)' },
    { value: 'medium', label: 'متوسط (۵ تا ۷ دقیقه)' },
    { value: 'long', label: 'بلند (۸ دقیقه به بالا)' },
  ];

  protected readonly paginationTokens = computed<readonly PaginationToken[]>(() => {
    const total = this.store.totalPages();
    const current = this.store.safeCurrentPage();

    if (total <= 7) {
      return Array.from({ length: total }, (_, idx) => idx + 1);
    }

    const tokens: PaginationToken[] = [1];
    const windowStart = Math.max(2, current - 1);
    const windowEnd = Math.min(total - 1, current + 1);

    if (windowStart > 2) {
      tokens.push('ellipsis-start');
    }
    for (let p = windowStart; p <= windowEnd; p++) {
      tokens.push(p);
    }
    if (windowEnd < total - 1) {
      tokens.push('ellipsis-end');
    }
    tokens.push(total);
    return tokens;
  });

  protected labelForCategory(category: FeedCategory): string {
    return category === 'all' ? 'همه' : category;
  }

  protected labelForContentType(contentType: FeedContentType): string {
    return contentType === 'all' ? 'همه انواع' : contentType;
  }

  protected onSearchInput(event: Event): void {
    this.store.setSearchQuery((event.target as HTMLInputElement).value);
  }

  protected onContentTypeChange(event: Event): void {
    this.store.setContentType((event.target as HTMLSelectElement).value as FeedContentType);
  }

  protected onReadTimeChange(event: Event): void {
    this.store.setReadTimeFilter((event.target as HTMLSelectElement).value as FeedReadTimeFilter);
  }

  protected onSortChange(event: Event): void {
    this.store.setSortBy((event.target as HTMLSelectElement).value as FeedSortOption);
  }

  protected goToPage(page: number): void {
    if (page < 1 || page > this.store.totalPages() || page === this.store.safeCurrentPage()) {
      return;
    }
    this.store.setPage(page);

    const target = this.gridSection()?.nativeElement;
    if (target && typeof target.scrollIntoView === 'function') {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }
}
