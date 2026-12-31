import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  BillingCycleId,
  BillingCycleOption,
  SubscriptionTier,
} from '../../../pricing/models/pricing.model';
import { PricingData } from '../../../pricing/services/pricing-data';
import { formatToman } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/** Subscription plan summary, tiered duration purchase actions, and mock billing history. */
@Component({
  selector: 'app-profile-subscription-page',
  imports: [RouterLink, FaNumberPipe],
  providers: [PricingData],
  templateUrl: './profile-subscription-page.html',
})
export default class ProfileSubscriptionPage {
  private readonly pricingData = inject(PricingData);

  protected readonly store = inject(ProfileStore);
  protected readonly cart = inject(CartStore);
  protected readonly billingCycles = this.pricingData.billingCycles;
  protected readonly subscriptionTiers = this.pricingData.subscriptionTiers;

  protected totalPriceFor(tier: SubscriptionTier, cycle: BillingCycleOption): number {
    return this.pricingData.computeTotalPriceToman(tier, cycle);
  }

  protected formatAmount(amount: number): string {
    return formatToman(amount);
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
      subtitle: `${cycle.durationLabel} · ${formatToman(totalPrice)} تومان`,
      meta: `SUB-${tier.id.toUpperCase()}-${cycle.months}M`,
      priceToman: totalPrice,
    });
  }
}
