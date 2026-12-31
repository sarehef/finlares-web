import { Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import {
  AuthMode,
  isValidAuthIdentifier,
  sanitizeReturnUrl,
} from '../../../../core/auth/auth.model';
import { AuthStore } from '../../../../core/auth/auth-store';

function identifierValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    if (!value) return null;
    return isValidAuthIdentifier(value) ? null : { invalidIdentifier: true };
  };
}

function passwordMatchValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = String(group.get('password')?.value ?? '');
    const confirmPassword = String(group.get('confirmPassword')?.value ?? '');
    if (!password || !confirmPassword) return null;
    return password === confirmPassword ? null : { passwordMismatch: true };
  };
}

/**
 * Combined login and registration gateway implementing the FinLARES `/auth`
 * Figma design (`FinLARES /auth — Login` & `FinLARES /auth — Register`).
 */
@Component({
  selector: 'app-auth-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.scss',
})
export default class AuthPage {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly activeMode = signal<AuthMode>('login');
  protected readonly returnUrl = signal<string>('/profile');
  protected readonly formError = signal<string | null>(null);
  protected readonly forgotHintVisible = signal(false);

  protected readonly showLoginPassword = signal(false);
  protected readonly showRegisterPassword = signal(false);
  protected readonly showConfirmPassword = signal(false);

  protected readonly loginSubmitted = signal(false);
  protected readonly registerSubmitted = signal(false);

  protected readonly loginForm = this.fb.nonNullable.group({
    identifier: ['', [Validators.required, identifierValidator()]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [false],
  });

  protected readonly registerForm = this.fb.nonNullable.group(
    {
      displayName: ['', [Validators.required, Validators.minLength(3)]],
      identifier: ['', [Validators.required, identifierValidator()]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: [passwordMatchValidator()] },
  );

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const modeParam = params.get('mode');
      if (modeParam === 'register' || modeParam === 'login') {
        this.activeMode.set(modeParam);
      }
      this.returnUrl.set(sanitizeReturnUrl(params.get('returnUrl')));
    });
  }

  protected switchMode(mode: AuthMode): void {
    if (this.activeMode() === mode) return;
    this.activeMode.set(mode);
    this.formError.set(null);
    this.forgotHintVisible.set(false);
  }

  protected toggleForgotHint(): void {
    this.forgotHintVisible.update((visible) => !visible);
  }

  protected onLoginSubmit(): void {
    this.loginSubmitted.set(true);
    this.formError.set(null);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      const firstInvalidId = this.loginForm.controls.identifier.invalid
        ? '#login-identifier'
        : '#login-password';
      this.host.nativeElement.querySelector<HTMLElement>(firstInvalidId)?.focus();
      return;
    }

    const { identifier, password, rememberMe } = this.loginForm.getRawValue();
    const result = this.auth.login({ identifier, password, rememberMe });
    if (!result.ok) {
      this.formError.set(result.error ?? 'ورود انجام نشد. دوباره تلاش کنید.');
      return;
    }

    void this.router.navigateByUrl(this.returnUrl());
  }

  protected onRegisterSubmit(): void {
    this.registerSubmitted.set(true);
    this.formError.set(null);

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      const firstInvalidId = this.registerForm.controls.displayName.invalid
        ? '#register-name'
        : this.registerForm.controls.identifier.invalid
          ? '#register-identifier'
          : this.registerForm.controls.password.invalid
            ? '#register-password'
            : this.registerForm.controls.confirmPassword.invalid ||
                this.registerForm.hasError('passwordMismatch')
              ? '#register-confirm-password'
              : '#register-accept-terms';
      this.host.nativeElement.querySelector<HTMLElement>(firstInvalidId)?.focus();
      return;
    }

    const { displayName, identifier, password } = this.registerForm.getRawValue();
    const result = this.auth.register({ displayName, identifier, password });
    if (!result.ok) {
      this.formError.set(result.error ?? 'ایجاد حساب انجام نشد. دوباره تلاش کنید.');
      return;
    }

    void this.router.navigateByUrl(this.returnUrl());
  }
}
