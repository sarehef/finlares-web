import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { FeedStore } from '../../services/feed-store';
import { ArticleCard } from '../article-card/article-card';

/** Full article reader page (`/feed/:id`). */
@Component({
  selector: 'app-article-detail-page',
  imports: [RouterLink, ArticleCard, EmptyState, DisclaimerBanner, FaNumberPipe],
  templateUrl: './article-detail-page.html',
  styleUrl: './article-detail-page.scss',
})
export default class ArticleDetailPage {
  protected readonly store = inject(FeedStore);
  readonly id = input.required<string>();

  protected readonly article = computed(() => this.store.getArticleById(this.id()));

  protected readonly relatedArticles = computed(() => {
    const current = this.article();
    return current ? this.store.getRelatedArticles(current, 3) : [];
  });
}
