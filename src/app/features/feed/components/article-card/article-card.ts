import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { FeedArticle, getCategoryKey } from '../../models/feed.model';

/** Marketplace-style article card used in the `/feed` grid and related articles section. */
@Component({
  selector: 'app-article-card',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './article-card.html',
  styleUrl: './article-card.scss',
})
export class ArticleCard {
  readonly article = input.required<FeedArticle>();
  readonly bookmarked = input<boolean>(false);
  readonly toggleBookmark = output<string>();

  protected readonly categoryKey = computed(() => getCategoryKey(this.article().category));

  protected onToggleBookmark(): void {
    this.toggleBookmark.emit(this.article().id);
  }
}
