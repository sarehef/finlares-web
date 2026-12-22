import { Component } from '@angular/core';

interface SocialLink {
  readonly id: string;
  readonly icon: string;
  readonly label: string;
  readonly href: string;
}

/** Two-column site footer with brand summary and social links using Material Symbols. */
@Component({
  selector: 'app-footer',
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.scss',
})
export class AppFooter {
  protected readonly socialLinks: readonly SocialLink[] = [
    { id: 'telegram', icon: 'send', label: 'تلگرام', href: '#' },
    { id: 'website', icon: 'language', label: 'وب‌سایت', href: '#' },
    { id: 'email', icon: 'alternate_email', label: 'ایمیل', href: '#' },
    { id: 'community', icon: 'forum', label: 'تالار گفتگو و لینکدین', href: '#' },
    { id: 'instagram', icon: 'photo_camera', label: 'اینستاگرام', href: '#' },
  ];
}
