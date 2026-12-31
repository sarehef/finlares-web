import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { AuthStore } from '../../../../core/auth/auth-store';
import AuthPage from './auth-page';

describe('AuthPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AuthPage],
      providers: [provideRouter([]), AuthStore],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('renders login tab active by default and switches to register tab', async () => {
    const fixture = TestBed.createComponent(AuthPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.textContent).toContain('به حساب خود وارد شوید');
    expect(el.querySelector('#auth-tab-login')?.getAttribute('aria-selected')).toBe('true');

    (el.querySelector('#auth-tab-register') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(el.textContent).toContain('حساب خود را ایجاد کنید');
    expect(el.querySelector('#auth-tab-register')?.getAttribute('aria-selected')).toBe('true');
    expect(el.textContent).not.toContain('نوع حساب');
    expect(el.textContent).not.toContain('پورتال مشتریان');
    expect(el.textContent).not.toContain('/auth');
    expect(el.querySelector('.fl-auth-bar')).toBeNull();
  });

  it('logs in with valid credentials and navigates to /profile', async () => {
    const fixture = TestBed.createComponent(AuthPage);
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const identifierInput = el.querySelector('#login-identifier') as HTMLInputElement;
    const passwordInput = el.querySelector('#login-password') as HTMLInputElement;
    identifierInput.value = 'ali@example.com';
    identifierInput.dispatchEvent(new Event('input'));
    passwordInput.value = 'secret123';
    passwordInput.dispatchEvent(new Event('input'));

    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(TestBed.inject(AuthStore).isAuthenticated()).toBe(true);
    expect(navigateSpy).toHaveBeenCalledWith('/profile');
  });
});
