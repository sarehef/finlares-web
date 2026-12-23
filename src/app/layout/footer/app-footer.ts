import { Component } from '@angular/core';

export type SocialIconId = 'instagram' | 'twitter' | 'linkedin' | 'telegram';

interface SocialLink {
  readonly id: SocialIconId;
  readonly label: string;
  readonly href: string;
}

/** Site footer with brand summary and unified 18px line SVG social links. */
@Component({
  selector: 'app-footer',
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.scss',
})
export class AppFooter {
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
