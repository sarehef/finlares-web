import { Component, computed, input } from '@angular/core';

/**
 * Generates a continuous vertical spine interrupted by spring-like helical coils
 * (matching the FinLARES Figma guide and hand-drawn sketch).
 */
function buildHelixPath(
  centerX: number,
  totalHeight: number,
  coilCenters: readonly number[],
  radiusX: number,
  loopHeight: number,
  turns: number,
): string {
  const parts: string[] = [`M ${centerX} 0`];
  const step = loopHeight / turns;

  for (const centerY of coilCenters) {
    const startY = centerY - loopHeight / 2;
    parts.push(`L ${centerX} ${startY.toFixed(1)}`);

    // Smooth entry into the first loop
    let y = startY;
    parts.push(
      `C ${(centerX - radiusX * 0.9).toFixed(1)} ${(y + step * 0.05).toFixed(1)}, ` +
        `${(centerX - radiusX * 1.15).toFixed(1)} ${(y + step * 0.65).toFixed(1)}, ` +
        `${centerX} ${(y + step * 0.9).toFixed(1)}`,
    );

    // Repeating overlapping helical loops
    for (let i = 0; i < turns - 1; i++) {
      const ly = startY + step * (0.9 + i * 0.95);
      const midY = ly + step * 0.45;
      const nextY = ly + step * 0.95;

      parts.push(
        `C ${(centerX + radiusX * 1.05).toFixed(1)} ${(ly + step * 0.22).toFixed(1)}, ` +
          `${(centerX + radiusX * 1.05).toFixed(1)} ${(ly - step * 0.16).toFixed(1)}, ` +
          `${(centerX - radiusX * 0.18).toFixed(1)} ${(midY - step * 0.26).toFixed(1)}`,
      );
      parts.push(
        `C ${(centerX - radiusX * 1.18).toFixed(1)} ${(midY - step * 0.18).toFixed(1)}, ` +
          `${(centerX - radiusX * 1.18).toFixed(1)} ${(midY + step * 0.56).toFixed(1)}, ` +
          `${centerX} ${nextY.toFixed(1)}`,
      );
      y = nextY;
    }

    // Smooth exit back to the center spine
    parts.push(
      `C ${(centerX + radiusX * 0.55).toFixed(1)} ${(y + step * 0.18).toFixed(1)}, ` +
        `${centerX} ${(y + step * 0.38).toFixed(1)}, ` +
        `${centerX} ${(y + step * 0.72).toFixed(1)}`,
    );
  }

  parts.push(`L ${centerX} ${totalHeight}`);
  return parts.join(' ');
}

/** Decorative SVG spine with scroll-filling helical coils connecting narrative chapters. */
@Component({
  selector: 'app-narrative-coil',
  templateUrl: './narrative-coil.html',
  styleUrl: './narrative-coil.scss',
})
export class NarrativeCoil {
  /** Normalized scroll fill progress from 0 to 1. */
  readonly progress = input<number>(0);
  /** Compact variant used along the start edge on mobile viewports. */
  readonly compact = input<boolean>(false);

  protected readonly viewBox = computed(() =>
    this.compact() ? '0 0 40 2200' : '0 0 96 2331',
  );

  protected readonly pathData = computed(() => {
    if (this.compact()) {
      return buildHelixPath(20, 2200, [190, 620, 1060, 1510, 1940], 11, 120, 4);
    }
    return buildHelixPath(48, 2331, [215, 675, 1145, 1615, 2075], 22, 168, 5);
  });

  protected readonly dashOffset = computed(() => {
    const clamped = Math.max(0, Math.min(1, this.progress()));
    return (1 - clamped).toFixed(4);
  });

  protected readonly gradientId = computed(() =>
    this.compact() ? 'fl-coil-grad-sm' : 'fl-coil-grad-lg',
  );
}
