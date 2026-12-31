import { TestBed } from '@angular/core/testing';

import { B2bContent } from '../../services/b2b-content';
import B2bPage from './b2b-page';

describe('B2bPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [B2bPage],
      providers: [B2bContent],
    }).compileComponents();
  });

  it('should render both focused B2B solution cards (Token-Based API and Copy-Trading Plugin) and audience points without disclaimer banner', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.fl-solution-card').length).toBe(2);
    expect(el.querySelectorAll('.fl-audience-card').length).toBe(3);
    expect(el.textContent).toContain('API هوش مالی سازمانی (بر پایه توکن)');
    expect(el.textContent).toContain('پلاگین کپی‌تریدینگ سازمانی');
    expect(el.textContent).not.toContain('JEV Verifier');
    expect(el.textContent).not.toContain('کانال‌های ارائه خدمات');
    expect(el.querySelector('app-disclaimer-banner')).toBeNull();
  });

  it('should display validation errors on empty submit', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(el.querySelectorAll('[role="alert"]').length).toBeGreaterThanOrEqual(4);
    expect(el.querySelector('[role="status"]')).toBeNull();
  });

  it('should submit and reset the inquiry form cleanly', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const org = el.querySelector<HTMLInputElement>('#b2b-org')!;
    const name = el.querySelector<HTMLInputElement>('#b2b-name')!;
    const contact = el.querySelector<HTMLInputElement>('#b2b-contact')!;
    const message = el.querySelector<HTMLTextAreaElement>('#b2b-message')!;

    org.value = 'گروه مالی نمونه';
    org.dispatchEvent(new Event('input'));
    name.value = 'مریم رضایی';
    name.dispatchEvent(new Event('input'));
    contact.value = 'maryam@example.ir';
    contact.dispatchEvent(new Event('input'));
    message.value = 'نیاز به بررسی اتصال API هوش مالی برای تیم تحلیل داریم.';
    message.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(el.querySelector('[role="status"]')?.textContent).toContain('گروه مالی نمونه');

    el.querySelector<HTMLButtonElement>('[role="status"] button')!.click();
    await fixture.whenStable();
    expect(el.querySelector('form')).toBeTruthy();
  });
});
