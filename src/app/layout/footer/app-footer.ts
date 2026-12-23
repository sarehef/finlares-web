import { Component } from '@angular/core';

interface SocialLink {
  readonly id: string;
  readonly iconClass: string;
  readonly label: string;
  readonly href: string;
}

/** Site footer with brand summary and FontAwesome social links (backed by assets/fonts-star). */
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
    {
      id: 'instagram',
      iconClass: 'fa-brands fa-instagram',
      label: 'اینستاگرام',
      href: this.socialMedias.instagram,
    },
    {
      id: 'twitter',
      iconClass: 'fa-brands fa-twitter',
      label: 'توییتر',
      href: this.socialMedias.twitter,
    },
    {
      id: 'linkedin',
      iconClass: 'fa-brands fa-linkedin',
      label: 'لینکدین',
      href: this.socialMedias.linkedin,
    },
    {
      id: 'telegram',
      iconClass: 'fa-brands fa-paper-plane',
      label: 'تلگرام',
      href: this.socialMedias.telegram,
    },
  ];
}
