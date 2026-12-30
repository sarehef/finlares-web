import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartStore } from '../../../../core/services/cart-store';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { HomeContent } from '../../../home/services/home-content';
import { SubscriptionPlan } from '../../models/pricing.model';
import { PricingData } from '../../services/pricing-data';

const FA_NUMBER = new Intl.NumberFormat('fa-IR');

/** Pricing & commercial models page presenting all four FinLARES revenue channels. */
@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, FaNumberPipe],
  providers: [HomeContent],
  templateUrl: './pricing-page.html',
  styleUrl: './pricing-page.scss',
})
export default class PricingPage {
  private readonly pricingData = inject(PricingData);
  private readonly homeContent = inject(HomeContent);
  protected readonly cart = inject(CartStore);

  protected readonly subscriptionPlans = this.pricingData.subscriptionPlans;
  protected readonly commercialChannels = this.pricingData.commercialChannels;
  protected readonly comparisonRows = this.pricingData.comparisonRows;
  protected readonly activeChannels = this.homeContent.activeChannels;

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
      subtitle: `${plan.durationLabel} · ${FA_NUMBER.format(plan.totalPriceToman)} تومان`,
      meta: `SUB-${plan.id.toUpperCase()}`,
      priceToman: plan.totalPriceToman,
    });
  }
}

