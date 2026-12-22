import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number.pipe';
import { AnalystProfile } from '../../models/analyst.model';

/** Compact, square clickable analyst card linking to `/analysts/:id`. */
@Component({
  selector: 'app-analyst-card',
  imports: [RouterLink, FaNumberPipe],
  templateUrl: './analyst-card.html',
  styleUrl: './analyst-card.scss',
})
export class AnalystCard {
  readonly analyst = input.required<AnalystProfile>();
}
