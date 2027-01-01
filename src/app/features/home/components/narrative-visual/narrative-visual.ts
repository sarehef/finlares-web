import { Component, computed, input, signal } from '@angular/core';

import {
  LedgerSampleRow,
  NarrativeAccent,
  NarrativeVisualId,
  RiskPreset,
  RiskPresetId,
} from '../../models/home.model';

/** Visual card companion for each chapter of the home product narrative. */
@Component({
  selector: 'app-narrative-visual',
  templateUrl: './narrative-visual.html',
  styleUrl: './narrative-visual.scss',
})
export class NarrativeVisual {
  readonly visualId = input.required<NarrativeVisualId>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly accent = input<NarrativeAccent>('teal');
  readonly riskPresets = input<readonly RiskPreset[]>([]);
  readonly ledgerRows = input<readonly LedgerSampleRow[]>([]);

  protected readonly selectedRiskId = signal<RiskPresetId>('balanced');

  protected readonly activePreset = computed<RiskPreset>(() => {
    const list = this.riskPresets();
    return (
      list.find((item) => item.id === this.selectedRiskId()) ??
      list[1] ?? { id: 'balanced', label: 'متعادل', bourse: 45, gold: 25, fixedIncome: 30 }
    );
  });

  protected selectRisk(id: RiskPresetId): void {
    this.selectedRiskId.set(id);
  }

  protected formatPercent(value: number): string {
    return `${new Intl.NumberFormat('fa-IR').format(value)}٪`;
  }
}
