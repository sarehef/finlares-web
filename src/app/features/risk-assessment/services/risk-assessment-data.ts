import { Service } from '@angular/core';

import { RiskProfileId } from '../../../core/services/risk-profile-store';
import { RiskProfileResult, RiskQuestion } from '../models/risk-assessment.model';

/**
 * Route-scoped dataset for the experimental risk assessment questionnaire.
 */
@Service({ autoProvided: false })
export class RiskAssessmentData {
  readonly questions: readonly RiskQuestion[] = [
    {
      id: 'horizon',
      order: 1,
      category: 'افق زمانی',
      prompt: 'افق زمانی اصلی شما برای نگهداری این سرمایه‌گذاری چقدر است؟',
      options: [
        {
          id: 'horizon-short',
          label: 'کمتر از ۱ سال',
          description: 'نیاز به ثبات سرمایه در کوتاه‌مدت',
          score: 1,
        },
        {
          id: 'horizon-mid',
          label: '۱ تا ۳ سال',
          description: 'توازن بین رشد میان‌مدت و کنترل نوسان',
          score: 2,
        },
        {
          id: 'horizon-long',
          label: 'بیش از ۳ سال',
          description: 'آمادگی برای عبور از چرخه‌های بازار',
          score: 3,
        },
      ],
    },
    {
      id: 'drawdown',
      order: 2,
      category: 'تحمل افت سرمایه',
      prompt: 'اگر ارزش سبد در یک دوره کوتاه ۱۵٪ کاهش یابد، چه واکنشی نشان می‌دهید؟',
      options: [
        {
          id: 'drawdown-low',
          label: 'خروج یا کاهش شدید ریسک',
          description: 'افت‌های بیش از ۵٪ تا ۸٪ برایم آزاردهنده است',
          score: 1,
        },
        {
          id: 'drawdown-mid',
          label: 'بازنگری آرام و انتظار',
          description: 'افت موقت تا ۱۵٪ را برای بازه میان‌مدت می‌پذیرم',
          score: 2,
        },
        {
          id: 'drawdown-high',
          label: 'حفظ ترکیب یا بازتعادل تدریجی',
          description: 'نوسانات بالاتر را به‌عنوان ویژگی بازار می‌پذیرم',
          score: 3,
        },
      ],
    },
    {
      id: 'liquidity',
      order: 3,
      category: 'نیاز به نقدشوندگی',
      prompt: 'در ۱۲ ماه آینده چقدر احتمال دارد به بخش عمده این سرمایه نیاز پیدا کنید؟',
      options: [
        {
          id: 'liquidity-high',
          label: 'احتمال بالا',
          description: 'ممکن است برای هزینه‌های ضروری به آن نیاز داشته باشم',
          score: 1,
        },
        {
          id: 'liquidity-mid',
          label: 'احتمال متوسط',
          description: 'صندوق اضطراری مجزا دارم اما انعطاف نقدشوندگی مهم است',
          score: 2,
        },
        {
          id: 'liquidity-low',
          label: 'احتمال کم',
          description: 'این بخش کاملاً مازاد بر نیازهای کوتاه‌مدت است',
          score: 3,
        },
      ],
    },
    {
      id: 'experience',
      order: 4,
      category: 'تجربه مالی',
      prompt: 'تجربه قبلی شما با ابزارهای مالی (سهام، صندوق طلا، درآمد ثابت) در چه سطحی است؟',
      options: [
        {
          id: 'exp-beginner',
          label: 'تازه‌کار',
          description: 'ترجیح می‌دهم ساختار ساده و کم‌نوسان داشته باشم',
          score: 1,
        },
        {
          id: 'exp-intermediate',
          label: 'متوسط',
          description: 'با تنوع‌بخشی و ریسک نوسان نسبی آشنا هستم',
          score: 2,
        },
        {
          id: 'exp-advanced',
          label: 'با‌تجربه',
          description: 'افت‌های دوره‌ای و مدیریت وزن دارایی‌ها برایم ملموس است',
          score: 3,
        },
      ],
    },
    {
      id: 'goal',
      order: 5,
      category: 'هدف اصلی',
      prompt: 'مهم‌ترین اولویت شما از این سبد آزمایشی چیست؟',
      options: [
        {
          id: 'goal-preserve',
          label: 'حفظ قدرت خرید با کمترین نوسان',
          description: 'اولویت نخست کنترل ریسک افت سرمایه است',
          score: 1,
        },
        {
          id: 'goal-balanced',
          label: 'رشد متعادل در کنار محافظت نسبی',
          description: 'ترکیب دارایی‌های تدافعی و رشدی',
          score: 2,
        },
        {
          id: 'goal-growth',
          label: 'بیشینه‌سازی رشد بلندمدت با پذیرش نوسان',
          description: 'حساسیت کمتر به نوسانات کوتاه‌مدت',
          score: 3,
        },
      ],
    },
  ];

  readonly maxScore = this.questions.length * 3;

  readonly profiles: Readonly<Record<RiskProfileId, RiskProfileResult>> = {
    low: {
      id: 'low',
      label: 'محافظه‌کارانه / ریسک پایین',
      shortLabel: 'ریسک پایین',
      minScore: 5,
      maxScore: 8,
      rationale:
        'بر اساس پاسخ‌های ثبت‌شده، حفظ ثبات سرمایه و کنترل افت کوتاه‌مدت در اولویت اصلی قرار دارد و نوسانات شدید با محدودیت‌های شما هم‌خوان نیست.',
      maxVolatilityNote: 'سقف نوسان هدف (آزمایشی): پایین — تمرکز بر ثبات و نقدشوندگی بالا',
      exposureNote:
        'قید ترکیب دارایی (آزمایشی): سهم غالب ابزارهای کم‌ریسک و درآمد ثابت، سهم محدود طلا و سهم اندک دارایی‌های رشدی.',
      badgeTone: 'success',
    },
    medium: {
      id: 'medium',
      label: 'متعادل / ریسک متوسط',
      shortLabel: 'ریسک متوسط',
      minScore: 9,
      maxScore: 12,
      rationale:
        'پاسخ‌های شما نشان‌دهنده تمایل به تعادل بین رشد میان‌مدت و مدیریت ریسک افت سرمایه است؛ بنابراین تنوع‌بخشی میان دارایی‌های تدافعی و رشدی اولویت دارد.',
      maxVolatilityNote: 'سقف نوسان هدف (آزمایشی): متوسط — پذیرش افت‌های دوره‌ای محدود',
      exposureNote:
        'قید ترکیب دارایی (آزمایشی): توزیع متوازن بین درآمد ثابت، صندوق طلا و سهام با کنترل وزن هر دسته.',
      badgeTone: 'warning',
    },
    high: {
      id: 'high',
      label: 'جسورانه / ریسک بالا',
      shortLabel: 'ریسک بالا',
      minScore: 13,
      maxScore: 15,
      rationale:
        'افق زمانی طولانی‌تر و تحمل بالاتر نسبت به افت‌های مقطعی اجازه می‌دهد سهم بیشتری به دارایی‌های رشدی با نوسان بالاتر در مدل آزمایشی اختصاص یابد.',
      maxVolatilityNote: 'سقف نوسان هدف (آزمایشی): بالا — آمادگی برای چرخه‌های نوسانی شدیدتر',
      exposureNote:
        'قید ترکیب دارایی (آزمایشی): سهم بیشتر دارایی‌های رشدی در کنار بخش کنترل‌شده طلا و نقدشوندگی پشتیبان.',
      badgeTone: 'danger',
    },
  };
}
