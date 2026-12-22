import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Company and platform overview page (`/about`). */
@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './about-page.html',
})
export default class AboutPage {}
