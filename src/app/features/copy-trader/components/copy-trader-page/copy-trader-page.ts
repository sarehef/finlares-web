import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DisclaimerBanner } from '../../../../shared/components/disclaimer-banner/disclaimer-banner';

interface CopyTraderFeature {
  readonly code: string;
  readonly title: string;
  readonly description: string;
}

interface CopyTraderStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

/** Overview page for the FinLARES Copy Trader product (`/copy-trader`). */
@Component({
  selector: 'app-copy-trader-page',
  imports: [RouterLink, DisclaimerBanner],
  templateUrl: './copy-trader-page.html',
})
export default class CopyTraderPage {
  protected readonly features: readonly CopyTraderFeature[] = [
    {
      code: 'CT-01',
      title: 'مدیریت ریسک خودکار',
      description:
        'تعیین سقف افت سرمایه (Drawdown)، حجم هر معامله و حد ضرر متناسب با پروفایل ریسک شما.',
    },
    {
      code: 'CT-02',
      title: 'شفافیت کامل عملکرد',
      description:
        'مشاهده سابقه ممیزی‌شده، نسبت ریسک به ریوارد و شاخص‌های ثبات استراتژی پیش از اتصال حساب.',
    },
    {
      code: 'CT-03',
      title: 'کنترل لحظه‌ای و توقف سریع',
      description:
        'امکان متوقف‌سازی یا جداسازی حساب از معامله‌گر مرجع در هر لحظه بدون جریمه یا تاخیر.',
    },
    {
      code: 'CT-04',
      title: 'تخصیص هوشمند سرمایه',
      description:
        'توزیع متوازن سرمایه میان چند معامله‌گر منتخب برای کاهش تمرکز ریسک روی یک استراتژی.',
    },
  ];

  protected readonly steps: readonly CopyTraderStep[] = [
    {
      step: '۱',
      title: 'انتخاب معامله‌گر یا استراتژی',
      description: 'مقایسه عملکرد و سوابق تحلیلگران در بازارکده سیگنال و انتخاب گزینه‌های هم‌راستا.',
    },
    {
      step: '۲',
      title: 'تنظیم محدودیت‌های ریسک',
      description: 'مشخص کردن میزان سرمایه اختصاصی، سقف ضرر روزانه و نسبت حجم هر معامله.',
    },
    {
      step: '۳',
      title: 'اجرای خودکار و پایش',
      description: 'کپی‌شدن دقیق معاملات با گزارش‌گیری شفاف و هشدارهای لحظه‌ای در پروفایل کاربری.',
    },
  ];
}
