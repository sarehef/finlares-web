import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FaNumberPipe } from '../../../../shared/pipes/fa-number-pipe';
import { HomeContent } from '../../../home/services/home-content';

interface LedgerPreviewRow {
  readonly id: string;
  readonly symbol: string;
  readonly market: string;
  readonly timestamp: string;
  readonly status: 'successful' | 'modified' | 'failed';
  readonly statusLabel: string;
  readonly note: string;
}

export type TeamSocialPlatform = 'linkedin' | 'github' | 'instagram';

export interface TeamSocialLink {
  readonly platform: TeamSocialPlatform;
  readonly label: string;
  readonly href?: string;
}

interface TeamMember {
  readonly id: string;
  readonly roleCode: string;
  readonly name: string;
  readonly roleLabel: string;
  readonly bio: readonly string[];
  readonly photoPath: string;
  readonly photoAlt: string;
  readonly socials: readonly TeamSocialLink[];
}

const DEFAULT_SOCIALS: readonly TeamSocialLink[] = [
  { platform: 'linkedin', label: 'لینکدین' },
  { platform: 'github', label: 'گیت‌هاب' },
  { platform: 'instagram', label: 'اینستاگرام' },
];

const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: 'behnam-taki',
    roleCode: 'CEO',
    name: 'بهنام تاکی',
    roleLabel: 'مدیرعامل',
    bio: [
      'دکتری هوش مصنوعی',
      'دانشگاه علم و صنعت ایران',
      'هماهنگی راهبردی - نظارت فنی - زیرساخت - DevOps',
    ],
    photoPath: 'assets/images/team/behnam-taki.jpg',
    photoAlt: 'تصویر بهنام تاکی، مدیرعامل',
    socials: [
      { platform: 'linkedin', label: 'لینکدین', href: 'https://www.linkedin.com/in/behnam-taki-9a442a79/' },
      { platform: 'github', label: 'گیت‌هاب', href: 'https://github.com/Behnam-Taki' },
      { platform: 'instagram', label: 'اینستاگرام', href: 'https://www.instagram.com/behnamtaki_/' },
    ],
  },
  {
    id: 'mohammad-khaki',
    roleCode: 'CTO · AI PM',
    name: 'محمد خاکی',
    roleLabel: 'مدیر محصول هوش مصنوعی و فناوری',
    bio: [
      'کارشناسی ارشد هوش مصنوعی',
      'دانشگاه علم و صنعت ایران',
      'راهبری محصول - طراحی معماری فنی',
    ],
    photoPath: 'assets/images/team/mohammad-khaki.jpg',
    photoAlt: 'تصویر محمد خاکی، مدیر محصول هوش مصنوعی و فناوری',
    socials: [
      { platform: 'linkedin', label: 'لینکدین', href: 'https://www.linkedin.com/in/mohammad-khaki' },
      { platform: 'github', label: 'گیت‌هاب', href: 'https://github.com/khakimoh' },
      { platform: 'instagram', label: 'اینستاگرام', href: 'https://www.instagram.com/khaki_mim' },
    ],
  },
  {
    id: 'sareh-eftekhari',
    roleCode: 'CDO',
    name: 'ساره افتخاری',
    roleLabel: 'مدیر ارشد داده',
    bio: [
      'کارشناسی ارشد هوش مصنوعی',
      'دانشگاه علم و صنعت ایران',
      'پژوهش و داده - ارزیابی روش‌های هوش مصنوعی',
      'توسعه رابط کاربری',
    ],
    photoPath: 'assets/images/team/sareh-eftekhari.jpg',
    photoAlt: 'تصویر ساره افتخاری، مدیر ارشد داده',
    socials: [
      { platform: 'linkedin', label: 'لینکدین', href: 'https://linkedin.com/in/sareh-eftekhari' },
      { platform: 'github', label: 'گیت‌هاب', href: 'https://github.com/sarehef' },
      { platform: 'instagram', label: 'اینستاگرام', href: 'https://www.instagram.com/sarehef' },
    ],
  },
  {
    id: 'parsa-moradi',
    roleCode: 'SECURITY',
    name: 'پارسا مرادی',
    roleLabel: 'سرپرست امنیت و انطباق',
    bio: [
      'حفاظت از داده‌ها - ثبت تغییرناپذیر سوابق تحلیلی',
      'هم‌راستایی با استانداردهای حریم خصوصی',
    ],
    photoPath: 'assets/images/team/fake-parsa.svg',
    photoAlt: 'تصویر جایگزین پارسا مرادی، سرپرست امنیت و انطباق',
    socials: DEFAULT_SOCIALS,
  },
  {
    id: 'niloofar-karimi',
    roleCode: 'DESIGN',
    name: 'نیلوفر کریمی',
    roleLabel: 'سرپرست طراحی محصول',
    bio: [
      'طراحی سیستم‌های تعاملی - تجربه کاربری مبتنی بر داده',
      'خوانایی گزارش‌ها و داشبوردهای مالی',
    ],
    photoPath: 'assets/images/team/fake-niloofar.svg',
    photoAlt: 'تصویر جایگزین نیلوفر کریمی، سرپرست طراحی محصول',
    socials: DEFAULT_SOCIALS,
  },
  {
    id: 'arash-rezaei',
    roleCode: 'QUANT',
    name: 'آرش رضایی',
    roleLabel: 'تحلیلگر ارشد کمی',
    bio: [
      'مدل‌سازی آماری بازار - طراحی معیارهای ریسک و بازده',
      'اجرای آزمون‌های تاریخی بر روی سیگنال‌ها',
    ],
    photoPath: 'assets/images/team/fake-arash.svg',
    photoAlt: 'تصویر جایگزین آرش رضایی، تحلیلگر ارشد کمی',
    socials: DEFAULT_SOCIALS,
  },
];

/** Company and platform overview page (`/about`). */
@Component({
  selector: 'app-about-page',
  imports: [RouterLink, FaNumberPipe],
  providers: [HomeContent],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export default class AboutPage {
  private readonly content = inject(HomeContent);

  protected readonly teamMembers = TEAM_MEMBERS;
  protected readonly engineCapabilities = this.content.engineCapabilities;

  /** Transparent sample of immutable signal outcomes (including failed and modified records). */
  protected readonly ledgerPreview: readonly LedgerPreviewRow[] = [
    {
      id: 'SIG-4051',
      symbol: 'فملی',
      market: 'بورس تهران',
      timestamp: '۱۴۰۵/۰۹/۲۸ · ۱۰:۱۵',
      status: 'successful',
      statusLabel: 'موفق',
      note: 'تحقق سناریوی بنیادی در بازه هدف',
    },
    {
      id: 'SIG-4048',
      symbol: 'عیار',
      market: 'صندوق طلا',
      timestamp: '۱۴۰۵/۰۹/۲۶ · ۱۴:۴۰',
      status: 'modified',
      statusLabel: 'اصلاح‌شده',
      note: 'تعدیل حد نوسان با ثبت تاریخچه کامل',
    },
    {
      id: 'SIG-4044',
      symbol: 'شپنا',
      market: 'بورس تهران',
      timestamp: '۱۴۰۵/۰۹/۲۴ · ۱۱:۰۵',
      status: 'failed',
      statusLabel: 'ناموفق',
      note: 'فعال‌شدن حد توقف بدون حذف از سابقه',
    },
  ];
}
