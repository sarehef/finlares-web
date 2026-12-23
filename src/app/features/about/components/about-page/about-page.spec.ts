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

  it('renders the main heading and three foundational principle cards', () => {
    const fixture = TestBed.createComponent(AboutPage);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent?.trim()).toBeTruthy();
    expect(el.querySelectorAll('.fl-glass-card').length).toBeGreaterThanOrEqual(3);
  });
});
