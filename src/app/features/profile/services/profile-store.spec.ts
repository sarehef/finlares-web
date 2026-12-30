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

  it('should compute initial Figma analyst metrics accurately', () => {
    const metrics = store.analystMetrics();
    expect(metrics.totalSignals).toBe(24);
    expect(metrics.successfulCount).toBe(15);
    expect(metrics.failedCount).toBe(7);
    expect(metrics.modifiedCount).toBe(1);
    expect(metrics.canceledCount).toBe(1);
    expect(metrics.winRatePercent).toBe(68);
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
