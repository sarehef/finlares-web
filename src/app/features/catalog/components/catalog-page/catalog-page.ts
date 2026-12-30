import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { HomeContent } from '../../../home/services/home-content';
import {
  CatalogCategory,
  CatalogItem,
  CatalogStage,
  stageLabel,
} from '../../models/catalog.model';
import { CatalogData } from '../../services/catalog-data';

/** Showcase catalog of FinLARES MVP, Prototype, and PoC results (`/catalog`). */
@Component({
  selector: 'app-catalog-page',
  imports: [RouterLink, DisclaimerBanner, EmptyState, FaNumberPipe],
  providers: [HomeContent],
  templateUrl: './catalog-page.html',
})
export default class CatalogPage {
  private readonly data = inject(CatalogData);
  private readonly homeContent = inject(HomeContent);

  protected readonly stages = this.data.stages;
  protected readonly categories = this.data.categories;
  protected readonly upcomingChannels = this.homeContent.upcomingChannels;
  protected readonly selectedStage = signal<CatalogStage>('all');
  protected readonly selectedCategory = signal<CatalogCategory>('all');
  protected readonly expandedId = signal<string | null>(null);

  protected readonly summaryCounts = computed(() => {
    const all = this.data.items;
    return {
      total: all.length,
      mvp: all.filter((item) => item.stage === 'mvp').length,
      prototype: all.filter((item) => item.stage === 'prototype').length,
      poc: all.filter((item) => item.stage === 'poc').length,
    };
  });

  protected readonly filteredItems = computed(() => {
    const stage = this.selectedStage();
    const category = this.selectedCategory();
    return this.data.items.filter((item) => {
      const stageMatch = stage === 'all' || item.stage === stage;
      const categoryMatch = category === 'all' || item.category === category;
      return stageMatch && categoryMatch;
    });
  });

  protected selectStage(stage: CatalogStage): void {
    this.selectedStage.set(stage);
  }

  protected selectCategory(category: CatalogCategory): void {
    this.selectedCategory.set(category);
  }

  protected resetFilters(): void {
    this.selectedStage.set('all');
    this.selectedCategory.set('all');
  }

  protected toggleDetails(item: CatalogItem): void {
    this.expandedId.update((current) => (current === item.id ? null : item.id));
  }

  protected isExpanded(id: string): boolean {
    return this.expandedId() === id;
  }

  protected stageText(stage: CatalogStage): string {
    return stageLabel(stage);
  }

  protected categoryText(category: CatalogCategory): string {
    return category === 'all' ? 'همه حوزه‌ها' : category;
  }
}
