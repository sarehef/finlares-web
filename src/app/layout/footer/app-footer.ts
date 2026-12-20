import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Site footer with general regulatory disclaimer and quick navigation. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './app-footer.html',
})
export class AppFooter {}
