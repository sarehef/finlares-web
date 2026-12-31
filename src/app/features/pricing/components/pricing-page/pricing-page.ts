import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { BillingCycleId, BillingCycleOption, SubscriptionTier } from '../../models/pricing.model';
import { PricingData } from '../../services/pricing-data';

const FA_NUMBER = new Intl.NumberFormat('fa-IR');

/** User-facing pricing page with unified tier comparison cards and inline duration buttons. */
@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './pricing-page.html',
  styleUrl: './pricing-page.scss',
})
export default class PricingPage {
  private readonly pricingData = inject(PricingData);
  protected readonly cart = inject(CartStore);

  protected readonly billingCycles = this.pricingData.billingCycles;
  protected readonly subscriptionTiers = this.pricingData.subscriptionTiers;
  protected readonly flexibleOfferings = this.pricingData.flexibleOfferings;

  protected totalPriceFor(tier: SubscriptionTier, cycle: BillingCycleOption): number {
    return this.pricingData.computeTotalPriceToman(tier, cycle);
  }

  protected cartItemId(tier: SubscriptionTier, cycleId: BillingCycleId): string {
    return `sub-${tier.id}-${cycleId}`;
  }

  protected isInCart(tier: SubscriptionTier, cycleId: BillingCycleId): boolean {
    return this.cart.has(this.cartItemId(tier, cycleId));
  }

  protected togglePlanInCart(tier: SubscriptionTier, cycle: BillingCycleOption): void {
    const totalPrice = this.totalPriceFor(tier, cycle);
    this.cart.toggle({
      id: this.cartItemId(tier, cycle.id),
      kind: 'product',
      title: `اشتراک ${tier.name} فین‌لارس (${cycle.label})`,
      subtitle: `${cycle.durationLabel} · ${FA_NUMBER.format(totalPrice)} تومان`,
      meta: `SUB-${tier.id.toUpperCase()}-${cycle.months}M`,
      priceToman: totalPrice,
    });
  }
}
