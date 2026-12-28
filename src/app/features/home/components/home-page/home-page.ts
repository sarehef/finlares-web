import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { HomeContent } from '../../services/home-content';
import { LivePriceSection } from '../live-price-section/live-price-section';

interface LedgerPreviewRow {
  readonly id: string;
  readonly symbol: string;
  readonly market: string;
  readonly timestamp: string;
  readonly status: 'successful' | 'modified' | 'failed';
  readonly statusLabel: string;
  readonly note: string;
}

/** Public landing page presenting the FinLARES Financial Intelligence platform. */
@Component({
  selector: 'app-home-page',
  imports: [RouterLink, FaNumberPipe, LivePriceSection],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export default class HomePage {
  private readonly content = inject(HomeContent);

  protected readonly engineCapabilities = this.content.engineCapabilities;
  protected readonly activeChannels = this.content.activeChannels;
  protected readonly upcomingChannels = this.content.upcomingChannels;

  /** Transparent sample of immutable signal outcomes (including failed and modified records). */
  protected readonly ledgerPreview: readonly LedgerPreviewRow[] = [
    {
      id: 'SIG-4051',
      symbol: 'فملی',
      market: 'بورس تهران',
      timestamp: '۱۴۰۵/۰۹/۲۸ · ۱۰:۱۵',
      status: 'successful',
      statusLabel: 'موفق',
      note: 'تحقق سناریوی بنیادی در بازه هدف',
    },
    {
      id: 'SIG-4048',
      symbol: 'عیار',
      market: 'صندوق طلا',
      timestamp: '۱۴۰۵/۰۹/۲۶ · ۱۴:۴۰',
      status: 'modified',
      statusLabel: 'اصلاح‌شده',
      note: 'تعدیل حد نوسان با ثبت تاریخچه کامل',
    },
    {
      id: 'SIG-4044',
      symbol: 'شپنا',
      market: 'بورس تهران',
      timestamp: '۱۴۰۵/۰۹/۲۴ · ۱۱:۰۵',
      status: 'failed',
      statusLabel: 'ناموفق',
      note: 'فعال‌شدن حد توقف بدون حذف از سابقه',
    },
  ];
}
