import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartItemKind, CartStore } from '../../../../core/services/cart-store';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';

const KIND_LABELS: Readonly<Record<CartItemKind, string>> = {
  signal: 'سیگنال',
  product: 'محصول',
};

/** Dedicated shopping cart page displaying items stored in `CartStore`. */
@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, EmptyState, FaNumberPipe],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export default class CartPage {
  protected readonly cart = inject(CartStore);
  protected readonly signalCount = computed(
    () => this.cart.items().filter((item) => item.kind === 'signal').length,
  );
  protected readonly productCount = computed(
    () => this.cart.items().filter((item) => item.kind === 'product').length,
  );
  protected readonly totalPriceToman = computed(() =>
    this.cart.items().reduce((sum, item) => sum + (item.priceToman ?? 0), 0),
  );
  protected readonly paymentNoticeVisible = signal(false);

  protected kindLabel(kind: CartItemKind): string {
    return KIND_LABELS[kind];
  }

  protected proceedToPayment(): void {
    this.paymentNoticeVisible.set(true);
  }
}
