import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { SubscriptionPlan } from '../../../pricing/models/pricing.model';
import { PricingData } from '../../../pricing/services/pricing-data';
import { formatToman } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/** Subscription plan summary, purchase actions, and mock billing history for investors. */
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
  protected readonly subscriptionPlans = this.pricingData.subscriptionPlans;

  protected formatAmount(amount: number): string {
    return formatToman(amount);
  }

  protected cartItemId(plan: SubscriptionPlan): string {
    return `sub-${plan.id}`;
  }

  protected isInCart(plan: SubscriptionPlan): boolean {
    return this.cart.has(this.cartItemId(plan));
  }

  protected togglePlanInCart(plan: SubscriptionPlan): void {
    this.cart.toggle({
      id: this.cartItemId(plan),
      kind: 'product',
      title: `اشتراک ${plan.name} هوش سرمایه‌گذاری`,
      subtitle: `${plan.durationLabel} · ${formatToman(plan.totalPriceToman)} تومان`,
      meta: `SUB-${plan.id.toUpperCase()}`,
      priceToman: plan.totalPriceToman,
    });
  }
}
