import { TestBed } from '@angular/core/testing';

import { ProfileStore } from './profile-store';

describe('ProfileStore', () => {
  let store: ProfileStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [ProfileStore],
    });
    store = TestBed.inject(ProfileStore);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should default to user role and persist role switches', () => {
    expect(store.role()).toBe('user');
    store.setRole('analyst');
    expect(store.role()).toBe('analyst');
    expect(localStorage.getItem('finlares-profile-role')).toBe('analyst');
  });

  it('should compute initial analyst metrics and qualification gates accurately', () => {
    const metrics = store.analystMetrics();
    expect(metrics.totalSignals).toBe(24);
    expect(metrics.activeCount).toBe(0);
    expect(metrics.successfulCount).toBe(15);
    expect(metrics.failedCount).toBe(7);
    expect(metrics.modifiedCount).toBe(1);
    expect(metrics.canceledCount).toBe(1);
    expect(metrics.winRatePercent).toBe(68);

    const qualification = store.analystQualification();
    expect(qualification.qualified).toBe(true);
    expect(qualification.metCount).toBe(3);
  });

  it('should publish new signals with active status, priceToman, and horizonLabel', () => {
    const created = store.publishSignal({
      symbol: 'XAUUSD',
      symbolName: 'انس جهانی طلا',
      isLatinSymbol: true,
      market: 'فلزات جهانی',
      direction: 'buy',
      targetPrice: '۳٬۵۰۰',
      stopPrice: '۳٬۳۸۰',
      takeProfitPct: 4.0,
      stopLossPct: 2.0,
      priceToman: 110_000,
      horizonLabel: 'کوتاه‌مدت (۱ تا ۲ هفته)',
      originalNote: 'واکنش تاییدشده به سطح حمایتی معتبر.',
    });

    expect(created.status).toBe('active');
    expect(created.priceToman).toBe(110_000);
    expect(created.horizonLabel).toBe('کوتاه‌مدت (۱ تا ۲ هفته)');
    expect(store.analystMetrics().activeCount).toBe(1);
  });

  it('should preserve original note when modifying or canceling a signal', () => {
    const target = store.analystSignals()[0];
    const originalNote = target.originalNote;

    store.modifySignal(target.id, 'تغییر حد ضرر به دلیل نوسان');
    const modified = store.analystSignals().find((s) => s.id === target.id);
    expect(modified?.status).toBe('modified');
    expect(modified?.originalNote).toBe(originalNote);
    expect(modified?.modificationNote).toBe('تغییر حد ضرر به دلیل نوسان');

    store.cancelSignal(target.id, 'لغو پیش از ورود');
    const canceled = store.analystSignals().find((s) => s.id === target.id);
    expect(canceled?.status).toBe('canceled');
    expect(canceled?.originalNote).toBe(originalNote);
  });
});
