import { Component, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ColorModeStore } from '../../core/services/color-mode-store';

/** Top bar: menu toggle (below lg) and FinLARES wordmark (locked to dark mode). */
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './app-header.html',
  styleUrl: './app-header.scss',
})
export class AppHeader {
  readonly sidebarOpen = input(false);
  /** id of the element the menu button controls. */
  readonly sidebarId = input.required<string>();
  readonly menuToggle = output<void>();

  // Kept injected so ColorModeStore enforces data-bs-theme="dark" at runtime.
  protected readonly colorMode = inject(ColorModeStore);
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  /** Used by the shell to restore focus when the off-canvas sidebar closes. */
  focusMenuButton(): void {
    this.menuButton()?.nativeElement.focus();
  }
}
