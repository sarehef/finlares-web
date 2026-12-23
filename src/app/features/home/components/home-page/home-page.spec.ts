import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeContent } from '../../services/home-content';
import HomePage from './home-page';

describe('HomePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [HomeContent, provideRouter([])],
    }).compileComponents();
  });

  it('should render borderless two-column Yin-Yang hero banner with only Fin and Lares', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const hero = el.querySelector('.fl-hero');
    expect(hero?.classList.contains('fl-hero--fullbleed')).toBe(true);
    expect(hero?.classList.contains('banner')).toBe(true);
    expect(hero?.classList.contains('d-print-none')).toBe(true);

    const panels = el.querySelectorAll('.fl-hero__panel');
    expect(panels.length).toBe(2);
    expect(panels[0]?.classList.contains('fl-hero__panel--light')).toBe(true);
    expect(panels[0]?.textContent?.trim()).toBe('Fin');
    expect(panels[1]?.classList.contains('fl-hero__panel--dark')).toBe(true);
    expect(panels[1]?.textContent?.trim()).toBe('Lares');

    expect(hero?.querySelectorAll('a, button, p').length).toBe(0);
  });

  it('should render all three engine capability cards', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(el.querySelectorAll('[aria-labelledby="home-engine-title"] article').length).toBe(3);
    expect(text).toContain('JEV Verifier');
    expect(text).toContain('LLM-as-a-Judge');
  });

  it('should render active and enterprise glass channel cards without disclaimer banner', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.fl-channel-card--active.glass-card').length).toBe(3);
    expect(el.querySelectorAll('.fl-channel-card--upcoming.glass-card').length).toBe(3);
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });
});
