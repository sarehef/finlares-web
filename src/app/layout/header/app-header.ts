import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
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
  host: {
    '(document:keydown.escape)': 'closeCart()',
    '(document:click)': 'onDocumentClick($event)',
  },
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
  protected readonly cartOpen = signal(false);
  protected readonly cartPanelId = 'app-header-cart-panel';

  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly cartWrapper = viewChild<ElementRef<HTMLElement>>('cartWrapper');
  private readonly cartButton = viewChild<ElementRef<HTMLButtonElement>>('cartButton');

  focusMenuButton(): void {
    this.menuButton()?.nativeElement.focus();
  }

  protected toggleCart(): void {
    this.cartOpen.update((open) => !open);
  }

  protected closeCart(): void {
    if (!this.cartOpen()) return;
    this.cartOpen.set(false);
    this.cartButton()?.nativeElement.focus();
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.cartOpen()) return;
    const wrapper = this.cartWrapper()?.nativeElement;
    const target = event.target as Node | null;
    if (wrapper && target && !wrapper.contains(target)) {
      this.cartOpen.set(false);
    }
  }
}
