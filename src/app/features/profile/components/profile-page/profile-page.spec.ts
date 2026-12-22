import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import ProfilePage from './profile-page';

describe('ProfilePage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProfilePage],
      providers: [RiskProfileStore, provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should link to portfolio, risk-assessment, and b2b hubs', async () => {
    const fixture = TestBed.createComponent(ProfilePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('a[href="/portfolio"]')).toBeTruthy();
    expect(el.querySelector('a[href="/risk-assessment"]')).toBeTruthy();
    expect(el.querySelector('a[href="/b2b"]')).toBeTruthy();
  });
});
