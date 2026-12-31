import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AnalystsApi } from '../../services/analysts-api';
import { AnalystsStore } from '../../services/analysts-store';
import AnalystDetailPage from './analyst-detail-page';

describe('AnalystDetailPage', () => {
  beforeEach(async () => {
    localStorage.clear();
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

    expect(el.querySelector('h1')?.textContent?.trim()).toBe('**');
    expect(el.querySelectorAll('tbody tr').length).toBe(arashSignals.length);

    const modifiedBtn = Array.from(
      el.querySelectorAll<HTMLButtonElement>('[aria-labelledby="detail-status-filter-label"] button'),
    ).find((b) => b.textContent?.includes('اصلاح‌شده'));
    modifiedBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('tbody tr').length).toBe(expectedModifiedCount);
    expect(el.querySelector('tbody')?.textContent).toContain('فملی');
  });

  it('should pin the clicked marketplace signal card at the top when signal query param is provided and allow toggling cart', async () => {
    const fixture = TestBed.createComponent(AnalystDetailPage);
    const store = TestBed.inject(AnalystsStore);
    fixture.componentRef.setInput('id', 'arash-radmanesh');
    fixture.componentRef.setInput('signal', 'SIG-2500');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const pinnedCard = el.querySelector('app-signal-card');
    expect(pinnedCard).not.toBeNull();
    expect(el.textContent).toContain('سیگنال انتخاب‌شده از بازارکده');
    expect(el.textContent).toContain('SIG-2500');

    expect(store.isInCart('SIG-2500')).toBe(false);
    const cartBtn = pinnedCard!.querySelector<HTMLButtonElement>('.fl-cart-btn')!;
    cartBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(store.isInCart('SIG-2500')).toBe(true);
    expect(el.querySelector('a[href="/cart"]')).not.toBeNull();
  });

  it('should render empty state when analyst id is not found', async () => {
    const fixture = TestBed.createComponent(AnalystDetailPage);
    fixture.componentRef.setInput('id', 'unknown-id');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-empty-state')?.textContent).toContain('تحلیلگر مورد نظر یافت نشد');
  });
});
