import { DOCUMENT, Service, computed, effect, inject, signal } from '@angular/core';

export type ColorModePreference = 'light' | 'dark' | 'system';
export type ColorMode = 'light' | 'dark';

/** Must match `$theme-attribute` in src/styles/config/_project.scss. */
const THEME_ATTRIBUTE = 'data-bs-theme';

/**
 * Color-mode store currently locked to dark mode while Light Mode is paused
 * (`$enabled-themes: ("dark")` in src/styles/config/_project.scss).
 */
@Service()
export class ColorModeStore {
  private readonly document = inject(DOCUMENT);

  readonly preference = signal<ColorModePreference>('dark');
  readonly mode = computed<ColorMode>(() => 'dark');

  constructor() {
    effect(() => this.document.documentElement.setAttribute(THEME_ATTRIBUTE, 'dark'));
  }

  setPreference(_preference: ColorModePreference): void {
    // Dark-only mode is active for this release.
    void _preference;
    this.preference.set('dark');
  }

  toggle(): void {
    // No-op while Light Mode is paused.
    this.preference.set('dark');
  }
}
