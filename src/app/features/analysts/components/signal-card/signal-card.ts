import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { MarketplaceSignalItem } from '../../models/analyst.model';

/**
 * Marketplace signal card matching the Figma layout: analyst identity + cart toggle,
 * 2×2 tinted signal metric boxes (TP, SL, R/R, FinLARES Score), hairline-divided
 * analyst performance row, and market category pill — without revealing the locked symbol.
 */
@Component({
  selector: 'app-signal-card',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './signal-card.html',
  styleUrl: './signal-card.scss',
})
export class SignalCard {
  readonly item = input.required<MarketplaceSignalItem>();
  readonly inCart = input<boolean>(false);
  readonly toggleCart = output<string>();

  protected readonly marketKey = computed(() => {
    switch (this.item().signal.market) {
      case 'بورس':
        return 'bourse';
      case 'فرابورس':
        return 'otc';
      case 'طلای آنلاین':
        return 'gold';
      case 'رمزارز':
        return 'crypto';
      default:
        return 'bourse';
    }
  });

  protected onToggleCart(): void {
    this.toggleCart.emit(this.item().signal.id);
  }
}
