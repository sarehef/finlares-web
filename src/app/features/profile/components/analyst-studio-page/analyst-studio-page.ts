import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';
import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import {
  SIGNAL_DIRECTION_LABELS,
  SignalDirection,
  computeRiskReward,
  formatToman,
} from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

/** Analyst workspace form to publish a new active signal with pricing, horizon, and live R/R preview. */
@Component({
  selector: 'app-analyst-studio-page',
  imports: [ReactiveFormsModule, RouterLink, DisclaimerBanner, FaNumberPipe],
  templateUrl: './analyst-studio-page.html',
})
export default class AnalystStudioPage {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(ProfileStore);

  protected readonly directionLabels = SIGNAL_DIRECTION_LABELS;
  protected readonly publishedId = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    symbol: ['XAUUSD', [Validators.required, Validators.minLength(2)]],
    symbolName: ['انس جهانی طلا'],
    market: ['فلزات جهانی', [Validators.required]],
    direction: ['buy' as SignalDirection, [Validators.required]],
    targetPrice: ['۳٬۴۵۰', [Validators.required]],
    stopPrice: ['۳٬۳۵۰', [Validators.required]],
    takeProfitPct: [4.5, [Validators.required, Validators.min(0.1)]],
    stopLossPct: [2.0, [Validators.required, Validators.min(0.1)]],
    priceToman: [95_000, [Validators.required, Validators.min(10_000)]],
    horizonLabel: ['کوتاه‌مدت (۱ تا ۲ هفته)', [Validators.required]],
    originalNote: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected readonly riskReward = computed(() => {
    const tp = Number(this.form.controls.takeProfitPct.value) || 0;
    const sl = Number(this.form.controls.stopLossPct.value) || 0;
    return computeRiskReward(tp, sl);
  });

  protected formatAmount(amount: number): string {
    return formatToman(Number(amount) || 0);
  }

  protected publish(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const isLatin = /^[A-Za-z0-9._-]+$/.test(raw.symbol.trim());
    const created = this.store.publishSignal({
      ...raw,
      isLatinSymbol: isLatin,
      takeProfitPct: Number(raw.takeProfitPct),
      stopLossPct: Number(raw.stopLossPct),
      priceToman: Number(raw.priceToman),
    });
    this.publishedId.set(created.id);
    this.form.controls.originalNote.reset('');
  }
}
