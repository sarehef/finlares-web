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

  it('should default to medium when no risk profile is stored and omit disclaimer banner', async () => {
    const fixture = TestBed.createComponent(PortfolioPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('a[href="/risk-assessment"]')).toBeTruthy();
    expect(
      el.querySelector('[data-profile-switch="medium"]')?.getAttribute('aria-pressed'),
    ).toBe('true');
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });

  it('should read stored profile and support interactive switching', async () => {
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

    expect(
      el.querySelector('[data-profile-switch="low"]')?.getAttribute('aria-pressed'),
    ).toBe('true');

    el.querySelector<HTMLButtonElement>('[data-profile-switch="high"]')!.click();
    await fixture.whenStable();

    expect(store.profileId()).toBe('high');
    expect(el.querySelector('tbody')?.textContent).toContain('DIGI-IDX');
  });
});
