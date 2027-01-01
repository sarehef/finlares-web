import { Component } from '@angular/core';

import { HomeContent } from '../../services/home-content';
import { LivePriceSection } from '../live-price-section/live-price-section';
import { ProductNarrativeSection } from '../product-narrative-section/product-narrative-section';

/** Public landing page presenting the FinLARES hero banner, live market prices, and product narrative. */
@Component({
  selector: 'app-home-page',
  imports: [LivePriceSection, ProductNarrativeSection],
  providers: [HomeContent],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export default class HomePage {}
