import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { EmptyState } from '../../shared/components/empty-state/empty-state';

/** Wildcard-route page. Default export so the route can lazy-load it. */
@Component({
  selector: 'app-not-found',
  imports: [EmptyState, RouterLink],
  template: `
    <app-empty-state
      [headingLevel]="1"
      title="صفحه مورد نظر یافت نشد"
      description="ممکن است نشانی واردشده نادرست باشد یا صفحه جابه‌جا شده است."
    >
      <a emptyStateActions class="btn btn-primary" routerLink="/">بازگشت به صفحه اصلی</a>
    </app-empty-state>
  `,
})
export default class NotFound {}
