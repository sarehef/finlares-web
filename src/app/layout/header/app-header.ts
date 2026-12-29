import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CartStore } from '../../core/services/cart-store';
import { ColorModeStore } from '../../core/services/color-mode-store';
import { NavItem } from '../../shared/models/nav-item.model';
import { FaNumberPipe } from '../../shared/pipes/fa-number-pipe';
import { MainNav } from '../navigation/main-nav';

/**
 * Fixed top navigation bar using a 3-column CSS Grid on desktop so main links
 * remain centered regardless of brand width, cart/profile button width, or zoom.
 */
@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, MainNav, FaNumberPipe],
  templateUrl: './app-header.html',
  styleUrl: './app-header.scss',
})
export class AppHeader {
  readonly items = input.required<readonly NavItem[]>();
  readonly sidebarOpen = input(false);
  /** id of the mobile drawer element the menu button controls. */
  readonly sidebarId = input.required<string>();
  readonly menuToggle = output<void>();

  // Kept injected so ColorModeStore enforces data-bs-theme="dark" at runtime.
  protected readonly colorMode = inject(ColorModeStore);
  protected readonly cart = inject(CartStore);

  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  focusMenuButton(): void {
    this.menuButton()?.nativeElement.focus();
  }
}
