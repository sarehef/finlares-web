import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { RiskAssessmentData } from '../../services/risk-assessment-data';
import RiskAssessmentPage from './risk-assessment-page';

describe('RiskAssessmentPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [RiskAssessmentPage],
      providers: [RiskAssessmentData, RiskProfileStore, provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  async function selectAllOptionsWithScore(
    fixture: ReturnType<typeof TestBed.createComponent<RiskAssessmentPage>>,
    score: number,
  ): Promise<void> {
    const el = fixture.nativeElement as HTMLElement;
    const names = ['horizon', 'drawdown', 'liquidity', 'experience', 'goal'];
    for (const name of names) {
      const radio = el.querySelector<HTMLInputElement>(
        `input[type="radio"][name="${name}"][value="${score}"]`,
      );
      expect(radio).toBeTruthy();
      radio!.checked = true;
      radio!.dispatchEvent(new Event('change'));
    }
    await fixture.whenStable();
  }

  it('should show validation errors when submitting incomplete questionnaire', async () => {
    const fixture = TestBed.createComponent(RiskAssessmentPage);
    const store = TestBed.inject(RiskProfileStore);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(el.querySelector('[role="alert"]')?.textContent).toContain('به همه پرسش‌ها پاسخ دهید');
    expect(store.profileId()).toBeNull();
  });

  it('should score answers into low/medium/high profiles and persist to RiskProfileStore', async () => {
    const fixture = TestBed.createComponent(RiskAssessmentPage);
    const store = TestBed.inject(RiskProfileStore);
    await fixture.whenStable();

    await selectAllOptionsWithScore(fixture, 1);
    (fixture.nativeElement as HTMLElement).querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(store.profileId()).toBe('low');
    expect(store.savedProfile()?.score).toBe(5);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('a[href="/portfolio"]')?.textContent,
    ).toContain('مشاهده سبد پیشنهادی');
    expect((fixture.nativeElement as HTMLElement).querySelector('app-disclaimer-banner')).toBeNull();
  });

  it('should clear saved profile and return to form on reset', async () => {
    const fixture = TestBed.createComponent(RiskAssessmentPage);
    const store = TestBed.inject(RiskProfileStore);
    await fixture.whenStable();

    await selectAllOptionsWithScore(fixture, 3);
    (fixture.nativeElement as HTMLElement).querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(store.profileId()).toBe('high');

    const retakeBtn = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
    ).find((b) => b.textContent?.includes('شروع مجدد پرسشنامه'));
    retakeBtn!.click();
    await fixture.whenStable();

    expect(store.profileId()).toBeNull();
    expect((fixture.nativeElement as HTMLElement).querySelector('form')).toBeTruthy();
  });
});
