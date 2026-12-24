import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AnalystsApi } from '../../services/analysts-api';
import { AnalystsStore } from '../../services/analysts-store';
import AnalystsPage from './analysts-page';

describe('AnalystsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalystsPage],
      providers: [AnalystsApi, AnalystsStore, provideRouter([])],
    }).compileComponents();
  });

  it('should render 4 compact square analyst cards with links to /analysts/:id and no shared table', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('بازارکده سیگنال');
    expect(el.querySelectorAll('app-analyst-card').length).toBe(4);
    expect(el.querySelector('app-signal-history-table')).toBeNull();
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();

    const firstCardLink = el.querySelector<HTMLAnchorElement>('app-analyst-card a');
    expect(firstCardLink?.getAttribute('href')).toBe('/analysts/arash-radmanesh');
  });

  it('should show clean market tags and omit AI badge and strategy descriptions', async () => {
    const fixture = TestBed.createComponent(AnalystsPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(text).toContain('بورس');
    expect(text).toContain('طلای آنلاین');
    expect(text).toContain('رمزارز');
    expect(text).not.toContain('فارکس');
    expect(text).not.toContain('فرابورس');
    expect(text).not.toContain('طلا و سکه');
    expect(text).not.toContain('ارز دیجیتال');
    expect(text).not.toContain('تولید شده توسط هوش مصنوعی');
    expect(text).not.toContain('تحلیلگر مجازی');
    expect(text).not.toContain('نسبت ریسک به بازده تعدیل‌شده');
  });
});
