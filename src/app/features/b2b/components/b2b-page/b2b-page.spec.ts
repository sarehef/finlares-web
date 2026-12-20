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

  it('should render both B2B solution cards, phase badge, audience points, and disclaimer', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('header')?.textContent).toContain('فاز ۳ و ۴');
    expect(el.querySelectorAll('.fl-solution-card').length).toBe(2);
    expect(el.querySelectorAll('.fl-audience-card').length).toBe(3);
    expect(el.textContent).toContain('B2B Financial Intelligence API');
    expect(el.textContent).toContain('Customized Enterprise Solutions');
    expect(el.querySelector('app-disclaimer-banner')?.textContent).toContain('قراردادی');
  });

  it('should display Persian validation errors on empty submit', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    const alerts = Array.from(el.querySelectorAll('[role="alert"]')).map((a) => a.textContent);
    expect(alerts.length).toBeGreaterThanOrEqual(4);
    expect(el.querySelector('[role="status"]')).toBeNull();
  });

  it('should validate contact info and perform mock submission then reset cleanly', async () => {
    const fixture = TestBed.createComponent(B2bPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const org = el.querySelector<HTMLInputElement>('#b2b-org')!;
    const name = el.querySelector<HTMLInputElement>('#b2b-name')!;
    const contact = el.querySelector<HTMLInputElement>('#b2b-contact')!;
    const channel = el.querySelector<HTMLSelectElement>('#b2b-channel')!;
    const message = el.querySelector<HTMLTextAreaElement>('#b2b-message')!;

    org.value = 'گروه مالی نمونه';
    org.dispatchEvent(new Event('input'));
    name.value = 'مریم رضایی';
    name.dispatchEvent(new Event('input'));
    contact.value = 'maryam@example.ir';
    contact.dispatchEvent(new Event('input'));
    channel.value = 'both';
    channel.dispatchEvent(new Event('change'));
    message.value = 'نیاز به بررسی اتصال API هوش مالی برای تیم تحلیل داریم.';
    message.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    const status = el.querySelector('[role="status"]');
    expect(status?.textContent).toContain('گروه مالی نمونه');
    expect(status?.textContent).toContain('مریم رضایی');
    expect(status?.textContent).toContain('هر دو مورد');
    expect(el.querySelector('form')).toBeNull();

    // Reset back to empty form
    const resetBtn = el.querySelector<HTMLButtonElement>('[role="status"] button')!;
    resetBtn.click();
    await fixture.whenStable();

    expect(el.querySelector('form')).toBeTruthy();
    expect(el.querySelector<HTMLInputElement>('#b2b-org')?.value).toBe('');
  });
});
