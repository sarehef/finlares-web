import { TestBed } from '@angular/core/testing';

import ContactPage from './contact-page';

describe('ContactPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
    }).compileComponents();
  });

  it('should validate empty submit and handle valid submission', async () => {
    const fixture = TestBed.createComponent(ContactPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const submitBtn = el.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submitBtn.disabled).toBe(true);

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(el.querySelectorAll('[role="alert"]').length).toBeGreaterThanOrEqual(4);

    const name = el.querySelector<HTMLInputElement>('#contact-name')!;
    const info = el.querySelector<HTMLInputElement>('#contact-info')!;
    const subject = el.querySelector<HTMLInputElement>('#contact-subject')!;
    const message = el.querySelector<HTMLTextAreaElement>('#contact-message')!;

    name.value = 'سارا محمدی';
    name.dispatchEvent(new Event('input'));
    info.value = 'sara@example.com';
    info.dispatchEvent(new Event('input'));
    subject.value = 'پشتیبانی';
    subject.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(submitBtn.disabled).toBe(true);

    message.value = 'سوال درباره امکانات پروفایل کاربری و تحلیلگران.';
    message.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(submitBtn.disabled).toBe(false);

    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(el.querySelector('[role="status"]')?.textContent).toContain('سارا محمدی');
  });
});
