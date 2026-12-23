import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ColorModeStore } from '../../core/services/color-mode-store';
import { NavItem } from '../../shared/models/nav-item.model';
import { MainNav } from '../navigation/main-nav';

/**
 * Fixed top navigation bar using a 3-column CSS Grid on desktop so main links
 * remain centered regardless of brand width, profile button width, or zoom.
 */
@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, MainNav],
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
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  focusMenuButton(): void {
    this.menuButton()?.nativeElement.focus();
  }
}
