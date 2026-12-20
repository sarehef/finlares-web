import { Component, input } from '@angular/core';

export type DisclaimerTone = 'info' | 'warning';

/**
 * Reusable notice banner for regulatory disclaimers, risk warnings, and
 * AI-generated content labels. Uses Bootstrap alerts configured via tokens.
 */
@Component({
  selector: 'app-disclaimer-banner',
  template: `
    <div
      class="alert mb-0"
      [class.alert-warning]="tone() === 'warning'"
      [class.alert-info]="tone() === 'info'"
      role="note"
      [attr.aria-label]="ariaLabel()"
    >
      @if (badge()) {
        <span
          class="badge me-2"
          [class.text-bg-warning]="tone() === 'warning'"
          [class.text-bg-info]="tone() === 'info'"
        >
          {{ badge() }}
        </span>
      }
      <span class="ds-type-body-sm">{{ message() }}</span>
    </div>
  `,
})
export class DisclaimerBanner {
  readonly message = input.required<string>();
  readonly badge = input('');
  readonly tone = input<DisclaimerTone>('warning');
  readonly ariaLabel = input('هشدار و سلب مسئولیت');
}
