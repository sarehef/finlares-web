import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export type SocialIconId = 'instagram' | 'twitter' | 'linkedin' | 'telegram';

interface SocialLink {
  readonly id: SocialIconId;
  readonly label: string;
  readonly href: string;
}

interface FooterLink {
  readonly label: string;
  readonly route: string;
}

interface PartnerItem {
  readonly id: string;
  readonly name: string;
}

/** Site footer implementing the two-row Figma layout with navigation, partners, brand info, and contact details. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.scss',
})
export class AppFooter {
  protected readonly quickAccessLinks: readonly FooterLink[] = [
    { label: 'خرید اشتراک', route: '/pricing' },
    { label: 'درباره ما', route: '/about' },
    { label: 'پشتیبانی', route: '/support' },
    { label: 'قوانین و مقررات', route: '/terms' },
  ];

  protected readonly helpLearningLinks: readonly FooterLink[] = [
    { label: 'نیوز فید و بلاگ', route: '/feed' },
    { label: 'سؤالات متداول', route: '/support' },
    { label: 'از کجا شروع بکنم؟', route: '/risk-assessment' },
  ];

  protected readonly partners: readonly PartnerItem[] = [
    { id: 'mci', name: 'همراه اول' },
    { id: 'quera', name: 'کوئرا' },
    { id: 'korsi', name: 'کورسی' },
  ];

  protected readonly contactInfo = {
    phoneDisplay: '۰۲۱-۱۲۳۴۵۶۷۸',
    phoneHref: 'tel:+982112345678',
    email: 'support@finlares.ir',
    emailHref: 'mailto:support@finlares.ir',
    address: 'تهران، آدرس دفتر مرکزی',
  } as const;

  protected readonly socialMedias = {
    instagram: 'https://instagram.com/finlares',
    twitter: 'https://twitter.com/finlares',
    linkedin: 'https://linkedin.com/company/finlares',
    telegram: 'https://t.me/finlares',
  } as const;

  protected readonly socialLinks: readonly SocialLink[] = [
    { id: 'instagram', label: 'اینستاگرام', href: this.socialMedias.instagram },
    { id: 'twitter', label: 'توییتر', href: this.socialMedias.twitter },
    { id: 'linkedin', label: 'لینکدین', href: this.socialMedias.linkedin },
    { id: 'telegram', label: 'تلگرام', href: this.socialMedias.telegram },
  ];
}
