import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { HomeContent } from '../../services/home-content';
import { NarrativeCoil } from '../narrative-coil/narrative-coil';
import { NarrativeVisual } from '../narrative-visual/narrative-visual';

/**
 * Scroll-driven product storytelling section below the live market prices ticker.
 * Faithful to the FinLARES Figma narrative layout (desktop alternating RTL + mobile stacked).
 */
@Component({
  selector: 'app-product-narrative-section',
  imports: [RouterLink, NarrativeCoil, NarrativeVisual],
  templateUrl: './product-narrative-section.html',
  styleUrl: './product-narrative-section.scss',
})
export class ProductNarrativeSection {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly content = inject(HomeContent);

  private readonly narrativeRef = viewChild<ElementRef<HTMLElement>>('narrativeTrack');

  protected readonly coilProgress = signal(0);
  protected readonly revealedIds = signal<ReadonlySet<string>>(new Set(['step-01']));

  constructor() {
    afterNextRender(() => {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        this.coilProgress.set(1);
        this.revealedIds.set(
          new Set([...this.content.narrativeSteps.map((s) => s.id), 'step-06']),
        );
        return;
      }

      this.initScrollProgress();
      this.initRevealObserver();
    });
  }

  protected isRevealed(id: string): boolean {
    return this.revealedIds().has(id);
  }

  protected scrollToStep(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  private initScrollProgress(): void {
    let rafId: number | null = null;

    const update = (): void => {
      rafId = null;
      const track = this.narrativeRef()?.nativeElement;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const start = viewportH * 0.72;
      const total = Math.max(1, rect.height - viewportH * 0.18);
      const raw = (start - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      this.coilProgress.set(clamped);
    };

    const schedule = (): void => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    });
  }

  private initRevealObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.revealedIds.set(
        new Set([...this.content.narrativeSteps.map((s) => s.id), 'step-06']),
      );
      return;
    }

    const host = this.narrativeRef()?.nativeElement?.closest('section');
    if (!host) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const next = new Set(this.revealedIds());
        let changed = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id && !next.has(id)) {
              next.add(id);
              changed = true;
            }
          }
        }
        if (changed) {
          this.revealedIds.set(next);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );

    const targets = host.querySelectorAll('[data-narrative-reveal]');
    targets.forEach((node) => observer.observe(node));

    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
