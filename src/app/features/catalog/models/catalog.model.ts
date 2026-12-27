export type CatalogStage = 'all' | 'mvp' | 'prototype' | 'poc';

export type CatalogCategory =
  | 'all'
  | 'هوش مصنوعی و راستی‌آزمایی'
  | 'بازارکده سیگنال'
  | 'مدیریت سبد و ریسک'
  | 'سرویس‌های داده و B2B';

export interface CatalogMetric {
  readonly label: string;
  readonly value: string;
}

export interface CatalogItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly stage: Exclude<CatalogStage, 'all'>;
  readonly category: Exclude<CatalogCategory, 'all'>;
  readonly statusLabel: string;
  readonly updatedAtLabel: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly metrics: readonly CatalogMetric[];
  readonly demoRoute?: string;
  readonly demoLabel?: string;
  readonly externalUrl?: string;
  readonly externalLabel?: string;
}

export function stageLabel(stage: CatalogStage): string {
  switch (stage) {
    case 'all':
      return 'همه مراحل';
    case 'mvp':
      return 'MVP';
    case 'prototype':
      return 'Prototype';
    case 'poc':
      return 'PoC';
  }
}
