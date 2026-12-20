import { TestBed } from '@angular/core/testing';

import { AnalystsApi } from '../../services/analysts-api';
import { AnalystsStore } from '../../services/analysts-store';
import AnalystsPage from './analysts-page';

describe('AnalystsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalystsPage],
      providers: [AnalystsApi, AnalystsStore],
    }).compileComponents();
  });

  it('should display AI-generated badge and disclaimer banner', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('header')?.textContent).toContain('تولید شده توسط هوش مصنوعی');
    expect(el.querySelectorAll('app-analyst-card').length).toBe(4);
    expect(el.querySelector('app-disclaimer-banner')?.textContent).toContain('هشدار ریسک');
  });

  it('should show all 4 signal statuses by default without cherry-picking', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('tr[data-signal-status="successful"]').length).toBeGreaterThan(0);
    expect(el.querySelectorAll('tr[data-signal-status="failed"]').length).toBeGreaterThan(0);
    expect(el.querySelectorAll('tr[data-signal-status="modified"]').length).toBeGreaterThan(0);
    expect(el.querySelectorAll('tr[data-signal-status="canceled"]').length).toBeGreaterThan(0);
    expect(el.querySelectorAll('tbody tr').length).toBe(15);
  });

  it('should filter signals by status and show preserved modification notes', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const modifiedBtn = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[aria-labelledby="status-filter-label"] button'),
    ).find((b) => b.textContent?.includes('اصلاح‌شده'));
    expect(modifiedBtn).toBeTruthy();

    modifiedBtn!.click();
    await fixture.whenStable();

    const rows = el.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
    expect(el.querySelectorAll('tr[data-signal-status="modified"]').length).toBe(3);
    expect(el.querySelector('tbody')?.textContent).toContain('ثبت اولیه:');
    expect(el.querySelector('tbody')?.textContent).toContain('یادداشت اصلاح:');
  });

  it('should filter history by selected analyst and render empty-state when no match exists', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    // Select Macro / Gold analyst via card button
    const analystSelect = el.querySelector<HTMLSelectElement>('#analyst-filter-select');
    expect(analystSelect).toBeTruthy();
    analystSelect!.value = 'macro-gold';
    analystSelect!.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(el.querySelectorAll('tbody tr').length).toBe(3);

    // Filter to canceled (macro-gold has 0 canceled signals)
    const canceledBtn = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[aria-labelledby="status-filter-label"] button'),
    ).find((b) => b.textContent?.includes('لغوشده'));
    canceledBtn!.click();
    await fixture.whenStable();

    expect(el.querySelector('app-empty-state')?.textContent).toContain('رکوردی با فیلتر انتخاب‌شده یافت نشد');

    // Reset filters from empty state
    const resetBtn = el.querySelector<HTMLButtonElement>('app-empty-state button');
    resetBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('tbody tr').length).toBe(15);
  });
});
