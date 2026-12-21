import { Component, input } from '@angular/core';

export type DisclaimerTone = 'info' | 'warning';

/**
 * Reusable notice banner for regulatory disclaimers, risk warnings, and
 * AI-generated content labels. Styled cleanly on dark navy tokens.
 */
@Component({
  selector: 'app-disclaimer-banner',
  template: `
    <div
      class="alert bg-body-tertiary text-body border mb-0"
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
