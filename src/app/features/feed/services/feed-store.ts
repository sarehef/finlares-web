import { Service, computed, inject, signal } from '@angular/core';

import {
  FeedArticle,
  FeedCategory,
  FeedContentType,
  FeedReadTimeFilter,
  FeedSortOption,
} from '../models/feed.model';
import { FeedData } from './feed-data';

/** Route-scoped signal store shared between `/feed` and `/feed/:id`. */
@Service({ autoProvided: false })
export class FeedStore {
  private readonly data = inject(FeedData);

  readonly pageSize = 12;

  readonly categories = this.data.categories;
  readonly contentTypes = this.data.contentTypes;
  readonly allArticles = this.data.articles;

  // Filters, sorting, and pagination
  readonly searchQuery = signal<string>('');
  readonly selectedCategory = signal<FeedCategory>('all');
  readonly selectedContentType = signal<FeedContentType>('all');
  readonly readTimeFilter = signal<FeedReadTimeFilter>('all');
  readonly sortBy = signal<FeedSortOption>('newest');
  readonly showBookmarkedOnly = signal<boolean>(false);
  readonly currentPage = signal<number>(1);

  // Client-side bookmarked article IDs
  readonly bookmarkedIds = signal<readonly string[]>([]);

  readonly filteredArticles = computed<readonly FeedArticle[]>(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const category = this.selectedCategory();
    const contentType = this.selectedContentType();
    const readTime = this.readTimeFilter();
    const sort = this.sortBy();
    const onlyBookmarked = this.showBookmarkedOnly();
    const bookmarks = this.bookmarkedIds();

    const matches = this.allArticles.filter((article) => {
      if (category !== 'all' && article.category !== category) {
        return false;
      }
      if (contentType !== 'all' && article.contentType !== contentType) {
        return false;
      }
      if (onlyBookmarked && !bookmarks.includes(article.id)) {
        return false;
      }
      if (readTime === 'short' && article.readMinutes > 4) {
        return false;
      }
      if (readTime === 'medium' && (article.readMinutes < 5 || article.readMinutes > 7)) {
        return false;
      }
      if (readTime === 'long' && article.readMinutes < 8) {
        return false;
      }
      if (query.length > 0) {
        const searchable = [
          article.title,
          article.excerpt,
          article.author,
          article.category,
          article.contentType,
          article.code,
          ...article.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }
      return true;
    });

    return [...matches].sort((a, b) => {
      switch (sort) {
        case 'oldest':
          return new Date(a.publishedAtIso).getTime() - new Date(b.publishedAtIso).getTime();
        case 'shortest':
          return a.readMinutes - b.readMinutes;
        case 'longest':
          return b.readMinutes - a.readMinutes;
        case 'newest':
        default:
          return new Date(b.publishedAtIso).getTime() - new Date(a.publishedAtIso).getTime();
      }
    });
  });

  readonly totalFilteredCount = computed<number>(() => this.filteredArticles().length);

  readonly totalPages = computed<number>(() =>
    Math.max(1, Math.ceil(this.totalFilteredCount() / this.pageSize)),
  );

  readonly safeCurrentPage = computed<number>(() => {
    const page = this.currentPage();
    return Math.min(Math.max(1, page), this.totalPages());
  });

  readonly paginatedArticles = computed<readonly FeedArticle[]>(() => {
    const page = this.safeCurrentPage();
    const start = (page - 1) * this.pageSize;
    return this.filteredArticles().slice(start, start + this.pageSize);
  });

  readonly pageRangeStart = computed<number>(() => {
    if (this.totalFilteredCount() === 0) return 0;
    return (this.safeCurrentPage() - 1) * this.pageSize + 1;
  });

  readonly pageRangeEnd = computed<number>(() => {
    const total = this.totalFilteredCount();
    if (total === 0) return 0;
    return Math.min(this.safeCurrentPage() * this.pageSize, total);
  });

  readonly activeFilterCount = computed<number>(() => {
    let count = 0;
    if (this.searchQuery().trim().length > 0) count++;
    if (this.selectedCategory() !== 'all') count++;
    if (this.selectedContentType() !== 'all') count++;
    if (this.readTimeFilter() !== 'all') count++;
    if (this.showBookmarkedOnly()) count++;
    if (this.sortBy() !== 'newest') count++;
    return count;
  });

  readonly bookmarkCount = computed<number>(() => this.bookmarkedIds().length);

  getArticleById(id: string): FeedArticle | null {
    return this.allArticles.find((article) => article.id === id) ?? null;
  }

  getRelatedArticles(article: FeedArticle, limit = 3): readonly FeedArticle[] {
    return this.allArticles
      .filter((item) => item.id !== article.id && item.category === article.category)
      .slice(0, limit);
  }

  setSearchQuery(value: string): void {
    this.searchQuery.set(value);
    this.currentPage.set(1);
  }

  selectCategory(category: FeedCategory): void {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }

  setContentType(contentType: FeedContentType): void {
    this.selectedContentType.set(contentType);
    this.currentPage.set(1);
  }

  setReadTimeFilter(filter: FeedReadTimeFilter): void {
    this.readTimeFilter.set(filter);
    this.currentPage.set(1);
  }

  setSortBy(sort: FeedSortOption): void {
    this.sortBy.set(sort);
    this.currentPage.set(1);
  }

  toggleShowBookmarkedOnly(): void {
    this.showBookmarkedOnly.update((prev) => !prev);
    this.currentPage.set(1);
  }

  setPage(page: number): void {
    this.currentPage.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
    this.selectedContentType.set('all');
    this.readTimeFilter.set('all');
    this.sortBy.set('newest');
    this.showBookmarkedOnly.set(false);
    this.currentPage.set(1);
  }

  isBookmarked(articleId: string): boolean {
    return this.bookmarkedIds().includes(articleId);
  }

  toggleBookmark(articleId: string): void {
    this.bookmarkedIds.update((current) =>
      current.includes(articleId)
        ? current.filter((id) => id !== articleId)
        : [...current, articleId],
    );
  }

  clearBookmarks(): void {
    this.bookmarkedIds.set([]);
    this.showBookmarkedOnly.set(false);
    this.currentPage.set(1);
  }
}
