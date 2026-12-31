import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CatalogData } from '../../services/catalog-data';
import CatalogPage from './catalog-page';

describe('CatalogPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogPage],
      providers: [provideRouter([]), CatalogData],
    }).compileComponents();
  });

  it('should render all catalog items and filter by stage and category', async () => {
    const fixture = TestBed.createComponent(CatalogPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article').length).toBe(6);

    const mvpBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find(
      (b) => b.textContent?.trim() === 'MVP',
    );
    mvpBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('article').length).toBe(3);

    const b2bBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find(
      (b) => b.textContent?.trim() === 'سرویس‌های داده و B2B',
    );
    b2bBtn!.click();
    await fixture.whenStable();

    expect(el.querySelectorAll('article').length).toBe(1);
  });

  it('should toggle details panel when clicking details button', async () => {
    const fixture = TestBed.createComponent(CatalogPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const detailsBtn = Array.from(el.querySelectorAll<HTMLButtonElement>('button')).find(
      (b) => b.textContent?.trim() === 'جزئیات نتایج',
    );
    expect(detailsBtn).toBeTruthy();
    expect(el.querySelector('#details-jev-verifier-engine')).toBeNull();

    detailsBtn!.click();
    await fixture.whenStable();

    expect(el.querySelector('#details-jev-verifier-engine')).toBeTruthy();
  });

  it('should render the enterprise solutions and roadmap section', async () => {
    const fixture = TestBed.createComponent(CatalogPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent?.trim()).toBe('آزمایشگاه محصول');
    expect(el.querySelectorAll('.fl-channel-card--upcoming').length).toBe(3);
    expect(el.textContent).toContain('سرویس‌های سازمانی و مسیر توسعه بعدی');
    expect(el.textContent).toContain('Token-Based Agentic AI API');
    expect(el.textContent).toContain('Enterprise Copy-Trading Plugin');
  });
});
