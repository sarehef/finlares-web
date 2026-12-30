import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { HomeContent } from '../../../home/services/home-content';
import { PricingData } from '../../services/pricing-data';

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

  protected readonly subscriptionPlans = this.pricingData.subscriptionPlans;
  protected readonly commercialChannels = this.pricingData.commercialChannels;
  protected readonly comparisonRows = this.pricingData.comparisonRows;
  protected readonly activeChannels = this.homeContent.activeChannels;
}

