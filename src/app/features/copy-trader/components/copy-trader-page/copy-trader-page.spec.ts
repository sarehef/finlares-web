import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import CopyTraderPage from './copy-trader-page';

describe('CopyTraderPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CopyTraderPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the copy trader page heading and key sections', () => {
    const fixture = TestBed.createComponent(CopyTraderPage);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent?.trim()).toBe('کپی‌تریدر');
    expect(compiled.textContent).toContain('ویژگی‌های کلیدی');
    expect(compiled.textContent).toContain('نحوه کارکرد در سه گام');
    expect(compiled.querySelector('a[href="/analysts"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/b2b"]')).toBeTruthy();
    expect(compiled.querySelector('a[href="/contact"]')).toBeTruthy();
  });
});
