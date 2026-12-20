import { Component, input, output } from '@angular/core';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import { VirtualAnalyst } from '../../models/analyst.model';

/** Presentational card for a single virtual AI analyst profile. */
@Component({
  selector: 'app-analyst-card',
  imports: [FaNumberPipe],
  templateUrl: './analyst-card.html',
  styleUrl: './analyst-card.scss',
})
export class AnalystCard {
  readonly analyst = input.required<VirtualAnalyst>();
  readonly selected = input(false);
  readonly selectAnalyst = output<string>();
}
