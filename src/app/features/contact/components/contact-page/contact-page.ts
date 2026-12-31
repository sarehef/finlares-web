import { Component, ElementRef, computed, inject, signal } from '@angular/core';

import { ContactDraft, ContactErrors, validateContactDraft } from '../../models/contact.model';

const EMPTY_CONTACT: ContactDraft = {
  fullName: '',
  contactInfo: '',
  subject: '',
  message: '',
};

/** Public contact page (`/contact`) with accessible validation. */
@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss',
})
export default class ContactPage {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly draft = signal<ContactDraft>(EMPTY_CONTACT);
  protected readonly submitAttempted = signal(false);
  protected readonly submittedDraft = signal<ContactDraft | null>(null);

  protected readonly errors = computed<ContactErrors>(() =>
    this.submitAttempted() ? validateContactDraft(this.draft()) : {},
  );

  protected readonly hasErrors = computed(() => Object.keys(this.errors()).length > 0);

  protected updateField<K extends keyof ContactDraft>(field: K, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.draft.update((current) => ({ ...current, [field]: value }));
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitAttempted.set(true);
    const validationErrors = validateContactDraft(this.draft());
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidId = validationErrors.fullName
        ? '#contact-name'
        : validationErrors.contactInfo
          ? '#contact-info'
          : validationErrors.subject
            ? '#contact-subject'
            : '#contact-message';
      this.host.nativeElement.querySelector<HTMLElement>(firstInvalidId)?.focus();
      return;
    }
    this.submittedDraft.set({ ...this.draft() });
  }

  protected resetForm(): void {
    this.draft.set(EMPTY_CONTACT);
    this.submitAttempted.set(false);
    this.submittedDraft.set(null);
  }
}
