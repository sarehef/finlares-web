import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AnalystsApi } from '../../services/analysts-api';
import { AnalystsStore } from '../../services/analysts-store';
import AnalystDetailPage from './analyst-detail-page';

describe('AnalystDetailPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalystDetailPage],
      providers: [AnalystsApi, AnalystsStore, provideRouter([])],
    }).compileComponents();
  });

  it('should display only the selected analyst signals and allow status filtering', async () => {
    const fixture = TestBed.createComponent(AnalystDetailPage);
    const store = TestBed.inject(AnalystsStore);
    fixture.componentRef.setInput('id', 'arash-radmanesh');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const arashSignals = store.getSignalsForAnalyst('arash-radmanesh');
    const expectedModifiedCount = arashSignals.filter((s) => s.status === 'modified').length;

    expect(el.querySelector('h1')?.textContent).toContain('آرش رادمنش');
    expect(el.querySelectorAll('tbody tr').length).toBe(arashSignals.length);

    const modifiedBtn = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[aria-labelledby="detail-status-filter-label"] button'),
    ).find((b) => b.textContent?.includes('اصلاح‌شده'));
    modifiedBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('tbody tr').length).toBe(expectedModifiedCount);
    expect(el.querySelector('tbody')?.textContent).toContain('فملی');
  });

  it('should render empty state when analyst id is not found', async () => {
    const fixture = TestBed.createComponent(AnalystDetailPage);
    fixture.componentRef.setInput('id', 'unknown-id');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-empty-state')?.textContent).toContain('تحلیلگر مورد نظر یافت نشد');
  });
});
