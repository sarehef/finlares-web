import { Component } from '@angular/core';

import { LivePriceSection } from '../live-price-section/live-price-section';

/** Public landing page presenting the FinLARES hero banner and live market prices. */
@Component({
  selector: 'app-home-page',
  imports: [LivePriceSection],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export default class HomePage {}
