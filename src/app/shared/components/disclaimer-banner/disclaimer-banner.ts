import { Component, input } from '@angular/core';

export type DisclaimerTone = 'info' | 'warning';

/**
 * Reusable notice banner for regulatory disclaimers, risk warnings, and
 * AI-generated content labels using frosted `.glass-card` surfaces.
 */
@Component({
  selector: 'app-disclaimer-banner',
  template: `
    <div
      class="glass-card p-3 p-md-4 mb-0"
      [class.glass-card--gold]="tone() === 'warning'"
      [class.glass-card--accent]="tone() === 'info'"
      role="note"
      [attr.aria-label]="ariaLabel()"
    >
      @if (badge()) {
        <span
          class="badge me-2"
          [class.text-bg-primary]="tone() === 'warning'"
          [class.text-bg-secondary]="tone() === 'info'"
        >
          {{ badge() }}
        </span>
      }
      <span class="ds-type-body-sm text-body-secondary">{{ message() }}</span>
    </div>
  `,
})
export class DisclaimerBanner {
  readonly message = input.required<string>();
  readonly badge = input('');
  readonly tone = input<DisclaimerTone>('warning');
  readonly ariaLabel = input('هشدار و سلب مسئولیت');
}
