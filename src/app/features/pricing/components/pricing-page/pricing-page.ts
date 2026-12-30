import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { PricingData } from '../../services/pricing-data';

/** Pricing & commercial models page presenting all four FinLARES revenue channels. */
@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './pricing-page.html',
  styleUrl: './pricing-page.scss',
})
export default class PricingPage {
  private readonly pricingData = inject(PricingData);

  protected readonly subscriptionPlans = this.pricingData.subscriptionPlans;
  protected readonly commercialChannels = this.pricingData.commercialChannels;
  protected readonly comparisonRows = this.pricingData.comparisonRows;
}

