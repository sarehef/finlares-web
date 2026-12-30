import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Public support and help center page (`/support`). */
@Component({
  selector: 'app-support-page',
  imports: [RouterLink],
  templateUrl: './support-page.html',
})
export default class SupportPage {}
