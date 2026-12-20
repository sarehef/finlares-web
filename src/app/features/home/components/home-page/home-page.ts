import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import { HomeContent } from '../../services/home-content';

/** Public landing page presenting the FinLARES Financial Intelligence Engine. */
@Component({
  selector: 'app-home-page',
  imports: [RouterLink, DisclaimerBanner, FaNumberPipe],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export default class HomePage {
  private readonly content = inject(HomeContent);

  protected readonly engineCapabilities = this.content.engineCapabilities;
  protected readonly activeChannels = this.content.activeChannels;
  protected readonly upcomingChannels = this.content.upcomingChannels;
}
