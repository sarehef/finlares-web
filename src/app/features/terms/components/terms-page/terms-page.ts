import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Public terms, privacy, and platform usage regulations page (`/terms`). */
@Component({
  selector: 'app-terms-page',
  imports: [RouterLink],
  templateUrl: './terms-page.html',
})
export default class TermsPage {}
