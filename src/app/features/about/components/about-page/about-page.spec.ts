import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import AboutPage from './about-page';

describe('AboutPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the main heading, foundational principle cards, and six team members', () => {
    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';
    expect(el.querySelector('h1')?.textContent?.trim()).toBeTruthy();
    expect(el.querySelectorAll('.fl-glass-card').length).toBeGreaterThanOrEqual(3);
    expect(el.querySelectorAll('.fl-team-item').length).toBe(6);
    expect(text).toContain('تیم بنیان‌گذار');
    expect(text).toContain('محمد خاکی');
    expect(text).toContain('بهنام تاکی');
    expect(text).toContain('ساره افتخاری');
    expect(text).toContain('دانشگاه علم و صنعت ایران');
  });
});
