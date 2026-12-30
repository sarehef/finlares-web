import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProfileStore } from '../../services/profile-store';

/** Account & identity details editor for both investor and analyst roles. */
@Component({
  selector: 'app-profile-account-page',
  imports: [ReactiveFormsModule],
  templateUrl: './profile-account-page.html',
})
export default class ProfileAccountPage {
  private readonly fb = inject(FormBuilder);
  protected readonly store = inject(ProfileStore);

  protected readonly savedMessage = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    specialtyTitle: [''],
    bio: [''],
  });

  constructor() {
    effect(() => {
      const account = this.store.activeAccount();
      this.form.reset(
        {
          displayName: account.displayName,
          email: account.email,
          phone: account.phone,
          specialtyTitle: account.specialtyTitle,
          bio: account.bio,
        },
        { emitEvent: false },
      );
      this.savedMessage.set(null);
    });
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.store.updateAccount(this.form.getRawValue());
    this.savedMessage.set('تغییرات حساب با موفقیت به‌صورت محلی ذخیره شد.');
  }
}
