import { Component, input } from '@angular/core';

export type DisclaimerTone = 'info' | 'warning';

/**
 * Reusable notice banner for regulatory disclaimers, risk warnings, and
 * AI-generated content labels using quiet hairline surfaces and the 2px audit rule.
 */
@Component({
  selector: 'app-disclaimer-banner',
  template: `
    <div
      class="fl-glass-card fl-audit-rule mb-0"
      [class.fl-audit-rule--warning]="tone() === 'warning'"
      role="note"
      [attr.aria-label]="ariaLabel()"
    >
      @if (badge()) {
        <span class="fl-meta-tag me-2">
          <span
            class="fl-status-dot"
            [class.fl-status-dot--warning]="tone() === 'warning'"
            aria-hidden="true"
          ></span>
          <span>{{ badge() }}</span>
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
