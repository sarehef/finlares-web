import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { sumAllocationWeights } from '../../models/portfolio.model';
import { PortfolioData } from '../../services/portfolio-data';
import PortfolioPage from './portfolio-page';

describe('PortfolioPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [PortfolioPage],
      providers: [PortfolioData, RiskProfileStore, provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should have asset weights summing to 100% for all three risk profiles', () => {
    const data = TestBed.inject(PortfolioData);
    for (const id of data.profileOrder) {
      expect(sumAllocationWeights(data.allocations[id].assets)).toBe(100);
    }
  });

  it('should default to medium when no risk profile is stored and show callout link', async () => {
    const fixture = TestBed.createComponent(PortfolioPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('header')?.textContent).toContain('تولید شده توسط هوش مصنوعی');
    expect(el.querySelector('a[href="/risk-assessment"]')).toBeTruthy();
    expect(
      el.querySelector('[data-profile-switch="medium"]')?.getAttribute('aria-pressed'),
    ).toBe('true');
    expect(el.querySelector('app-disclaimer-banner')?.textContent).toContain('هشدار ریسک');
  });

  it('should read stored risk profile from RiskProfileStore', async () => {
    const store = TestBed.inject(RiskProfileStore);
    store.saveProfile({
      profileId: 'low',
      score: 6,
      maxScore: 15,
      completedAtIso: '2026-12-20T10:00:00.000Z',
    });

    const fixture = TestBed.createComponent(PortfolioPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('a[href="/risk-assessment"]')).toBeNull();
    expect(
      el.querySelector('[data-profile-switch="low"]')?.getAttribute('aria-pressed'),
    ).toBe('true');
    expect(el.querySelector('tbody')?.textContent).toContain('درآمد ثابت');
  });

  it('should allow interactive switching between profiles and update RiskProfileStore', async () => {
    const fixture = TestBed.createComponent(PortfolioPage);
    const store = TestBed.inject(RiskProfileStore);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const highBtn = el.querySelector<HTMLButtonElement>('[data-profile-switch="high"]')!;
    highBtn.click();
    await fixture.whenStable();

    expect(store.profileId()).toBe('high');
    expect(highBtn.getAttribute('aria-pressed')).toBe('true');
    expect(el.querySelector('tbody')?.textContent).toContain('DIGI-IDX');
    expect(el.textContent).toContain('JEV Verifier');
  });
});
