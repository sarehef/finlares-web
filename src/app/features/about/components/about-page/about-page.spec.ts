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

  it('renders the main heading, foundational principle cards, and only the three real founders', () => {
    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('درباره فین‌لارس');
    expect(el.querySelectorAll('.fl-glass-card').length).toBeGreaterThanOrEqual(3);
    expect(el.querySelectorAll('.fl-team-card').length).toBe(3);
    expect(el.querySelectorAll('.fl-team-card__social-btn').length).toBe(9);
    const links = Array.from(el.querySelectorAll('a.fl-team-card__social-btn')).map((a) =>
      a.getAttribute('href'),
    );
    expect(links).toEqual([
      'https://www.linkedin.com/in/behnam-taki-9a442a79/',
      'https://github.com/Behnam-Taki',
      'https://www.instagram.com/behnamtaki_/',
      'https://www.linkedin.com/in/mohammad-khaki',
      'https://github.com/khakimoh',
      'https://www.instagram.com/khaki_mim',
      'https://linkedin.com/in/sareh-eftekhari',
      'https://github.com/sarehef',
      'https://www.instagram.com/sarehef',
    ]);
    expect(text).toContain('تیم بنیان‌گذار');
    expect(text).toContain('محمد خاکی');
    expect(text).toContain('بهنام تاکی');
    expect(text).toContain('ساره افتخاری');
    expect(text).not.toContain('پارسا مرادی');
    expect(text).not.toContain('نیلوفر کریمی');
    expect(text).not.toContain('آرش رضایی');
  });

  it('renders the audited signal ledger preview and three-stage engine pipeline without internal research names', () => {
    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(el.querySelectorAll('.fl-ledger-preview__row').length).toBe(3);
    expect(el.querySelectorAll('.fl-pipeline__stage').length).toBe(3);
    expect(text).toContain('تصمیم‌گیری سرمایه‌گذاری با تاریخچه شفاف و قابل بررسی');
    expect(text).toContain('Agentic AI');
    expect(text).not.toContain('JEV Verifier');
    expect(text).not.toContain('LLM-as-a-Judge');
    expect(text).not.toContain('Step-Level Reasoning Intervention');
  });
});
