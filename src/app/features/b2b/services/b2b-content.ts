import { Service } from '@angular/core';

import { B2bSolution, IntegrationPoint } from '../models/b2b.model';

/** Route-scoped content for the B2B enterprise offerings page. */
@Service({ autoProvided: false })
export class B2bContent {
  readonly solutions: readonly B2bSolution[] = [
    {
      id: 'api',
      title: 'رابط برنامه‌نویسی هوش مالی',
      technicalLabel: 'B2B Financial Intelligence API',
      phaseLabel: 'سرویس سازمانی',
      description:
        'اتصال مستقیم کارگزاری‌ها، صرافی‌ها، صندوق‌های سرمایه‌گذاری و فین‌تک‌ها به موتور مشترک FinLARES برای دریافت تحلیل شواهد ساختاریافته و خروجی‌های تخصیص سبد.',
      capabilities: [
        'ارائه خروجی ساختاریافته JSON شامل شواهد، نتیجه راستی‌آزمایی و قیود ریسک',
        'پوشش تحلیل‌های چندعاملی با قابلیت ممیزی و ثبت زمان‌بندی',
        'امکان تعریف محدودیت‌های اختصاصی ریسک و تنوع‌بخشی در هر درخواست',
      ],
      pricingNote: 'مدل ارائه: اشتراک مصرفی (Pay-as-you-go) همراه با توافق‌نامه سطح سرویس سازمانی (SLA).',
    },
    {
      id: 'custom',
      title: 'راهکارهای اختصاصی هوش مالی',
      technicalLabel: 'Customized Financial Intelligence Solutions',
      phaseLabel: 'اختصاصی سازمان',
      description:
        'طراحی و استقرار موتورهای تحلیلی و پشتیبانی تصمیم اختصاصی متناسب با یک کلاس دارایی مشخص یا گردش کار داخلی نهادهای مالی.',
      capabilities: [
        'سفارشی‌سازی عامل‌های تحلیلی و قواعد JEV Verifier برای سیاست‌های داخلی سازمان',
        'یکپارچه‌سازی با پلتفرم‌های گردش کار و داشبوردهای سازمانی',
        'گزارش‌دهی مدیریتی و ثبت کامل تاریخچه تغییرناپذیر خروجی‌ها',
      ],
      pricingNote: 'مدل ارائه: طراحی اختصاصی و پشتیبانی مستمر بر اساس قرارداد.',
    },
  ];

  readonly audiencePoints: readonly IntegrationPoint[] = [
    {
      id: 'brokerages',
      title: 'کارگزاری‌ها',
      description:
        'افزودن لایه پشتیبانی تصمیم‌گیری مبتنی بر شواهد و خلاصه ریسک به ابزارهای معاملاتی و پژوهشی مشتریان.',
    },
    {
      id: 'exchanges-funds',
      title: 'صرافی‌ها و صندوق‌های سرمایه‌گذاری',
      description:
        'پایش ساختاریافته رژیم‌های ریسک، بازبینی انسجام تحلیل‌ها و مستندسازی فرآیندهای بررسی داخلی.',
    },
    {
      id: 'asset-managers',
      title: 'سبدگردان‌ها و پلتفرم‌های مالی',
      description:
        'مدل‌سازی محدودیت‌های پروفایل ریسک و تولید گزارش‌های شفاف تخصیص دارایی برای تیم‌های تحلیلی.',
    },
  ];
}
