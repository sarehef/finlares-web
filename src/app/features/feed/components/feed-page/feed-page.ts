import { Component, computed, inject, signal } from '@angular/core';

import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { FeedCategory } from '../../models/feed.model';
import { FeedData } from '../../services/feed-data';

/** Market news and analytical articles feed page (`/feed`). */
@Component({
  selector: 'app-feed-page',
  imports: [EmptyState, FaNumberPipe],
  templateUrl: './feed-page.html',
})
export default class FeedPage {
  private readonly data = inject(FeedData);

  protected readonly categories = this.data.categories;
  protected readonly selectedCategory = signal<FeedCategory>('all');

  protected readonly filteredArticles = computed(() => {
    const category = this.selectedCategory();
    return category === 'all'
      ? this.data.articles
      : this.data.articles.filter((article) => article.category === category);
  });

  protected selectCategory(category: FeedCategory): void {
    this.selectedCategory.set(category);
  }

  protected labelFor(category: FeedCategory): string {
    return category === 'all' ? 'همه' : category;
  }
}
