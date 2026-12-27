import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TeamMember {
  readonly id: string;
  readonly roleCode: string;
  readonly name: string;
  readonly roleLabel: string;
  readonly bio: string;
  readonly photoPath: string;
  readonly photoAlt: string;
}

const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'sareh-eftekhari',
    roleCode: 'CDO',
    name: 'ساره افتخاری',
    roleLabel: 'مدیر ارشد داده',
    bio: 'کارشناسی ارشد هوش مصنوعی، دانشگاه علم و صنعت ایران. پژوهش و داده، ارزیابی روش‌های هوش مصنوعی و توسعه رابط کاربری.',
    photoPath: 'assets/images/team/sareh-eftekhari.jpg',
    photoAlt: 'تصویر ساره افتخاری، مدیر ارشد داده',
  },
  {
    id: 'mohammad-khaki',
    roleCode: 'CTO · AI PM',
    name: 'محمد خاکی',
    roleLabel: 'مدیر محصول هوش مصنوعی و فناوری',
    bio: 'کارشناسی ارشد مهندسی کامپیوتر، گرایش هوش مصنوعی، دانشگاه علم و صنعت ایران. راهبری محصول و طراحی معماری فنی.',
    photoPath: 'assets/images/team/mohammad-khaki.jpg',
    photoAlt: 'تصویر محمد خاکی، مدیر محصول هوش مصنوعی و فناوری',
  },
  {
    id: 'behnam-taki',
    roleCode: 'CEO',
    name: 'بهنام تاکی',
    roleLabel: 'مدیرعامل',
    bio: 'دکتری هوش مصنوعی، دانشگاه علم و صنعت ایران. هماهنگی راهبردی، نظارت فنی، زیرساخت و DevOps.',
    photoPath: 'assets/images/team/behnam-taki.jpg',
    photoAlt: 'تصویر بهنام تاکی، مدیرعامل',
  },
  {
    id: 'arash-rezaei',
    roleCode: 'QUANT',
    name: 'آرش رضایی',
    roleLabel: 'تحلیلگر ارشد کمی',
    bio: 'مدل‌سازی آماری بازار، طراحی معیارهای ارزیابی ریسک و بازده و اجرای آزمون‌های تاریخی بر روی سیگنال‌ها.',
    photoPath: 'assets/images/team/fake-arash.svg',
    photoAlt: 'تصویر جایگزین آرش رضایی، تحلیلگر ارشد کمی',
  },
  {
    id: 'niloofar-karimi',
    roleCode: 'DESIGN',
    name: 'نیلوفر کریمی',
    roleLabel: 'سرپرست طراحی محصول',
    bio: 'طراحی سیستم‌های تعاملی، تجربه کاربری مبتنی بر داده و خوانایی گزارش‌ها و داشبوردهای مالی.',
    photoPath: 'assets/images/team/fake-niloofar.svg',
    photoAlt: 'تصویر جایگزین نیلوفر کریمی، سرپرست طراحی محصول',
  },
  {
    id: 'parsa-moradi',
    roleCode: 'SECURITY',
    name: 'پارسا مرادی',
    roleLabel: 'سرپرست امنیت و انطباق',
    bio: 'حفاظت از داده‌ها، تضمین ثبت تغییرناپذیر سوابق تحلیلی و هم‌راستایی با استانداردهای حریم خصوصی.',
    photoPath: 'assets/images/team/fake-parsa.svg',
    photoAlt: 'تصویر جایگزین پارسا مرادی، سرپرست امنیت و انطباق',
  },
];

/** Company and platform overview page (`/about`). */
@Component({
  selector: 'app-about-page',
  imports: [RouterLink],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export default class AboutPage {
  protected readonly teamMembers = TEAM_MEMBERS;
}
