import { Component, inject, signal } from '@angular/core';

import { CartStore } from '../../../../core/services/cart-store';
import { RiskProfileStore } from '../../../../core/services/risk-profile-store';
import { NotificationPreferences } from '../../models/profile.model';
import { ProfileStore } from '../../services/profile-store';

interface PreferenceItem {
  readonly key: keyof NotificationPreferences;
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

/** Notification preferences and local demo reset controls. */
@Component({
  selector: 'app-profile-settings-page',
  templateUrl: './profile-settings-page.html',
  styleUrl: './profile-settings-page.scss',
})
export default class ProfileSettingsPage {
  protected readonly store = inject(ProfileStore);
  private readonly riskStore = inject(RiskProfileStore);
  private readonly cart = inject(CartStore);

  protected readonly feedback = signal<string | null>(null);

  protected readonly preferenceItems: readonly PreferenceItem[] = [
    {
      key: 'signalStatusAlerts',
      id: 'pref-signal-status',
      title: 'تغییر وضعیت سیگنال‌ها',
      description: 'اعلان لحظه‌ای هنگام اصلاح، لغو یا ثبت نتیجه سیگنال',
    },
    {
      key: 'weeklyDigestEmail',
      id: 'pref-weekly-email',
      title: 'خلاصه تحلیلی هفتگی (ایمیل)',
      description: 'ارسال مرور هفتگی وضعیت بازار و عملکرد تحلیلگران منتخب',
    },
    {
      key: 'telegramAlerts',
      id: 'pref-telegram',
      title: 'اعلان از طریق ربات تلگرام',
      description: 'دریافت هشدارهای انتخابی در کانال رسمی تلگرام',
    },
    {
      key: 'securityLoginAlerts',
      id: 'pref-security',
      title: 'هشدارهای امنیتی ورود',
      description: 'اطلاع‌رسانی در صورت ثبت نشست جدید روی حساب کاربری',
    },
  ];

  protected isEnabled(key: keyof NotificationPreferences): boolean {
    return this.store.preferences()[key];
  }

  protected togglePreference(key: keyof NotificationPreferences): void {
    const current = this.store.preferences();
    this.store.updatePreferences({
      ...current,
      [key]: !current[key],
    });
    this.feedback.set('تنظیمات اعلان‌ها به‌صورت محلی به‌روزرسانی شد.');
  }

  protected resetLocalData(): void {
    this.store.resetDemoState();
    this.riskStore.clear();
    this.cart.clear();
    this.feedback.set('داده‌های نمایشی محلی به حالت اولیه بازگردانده شدند.');
  }
}
