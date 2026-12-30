import { Component, computed, signal } from '@angular/core';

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
  protected readonly draft = signal<ContactDraft>(EMPTY_CONTACT);
  protected readonly submitAttempted = signal(false);
  protected readonly submittedDraft = signal<ContactDraft | null>(null);

  protected readonly errors = computed<ContactErrors>(() =>
    this.submitAttempted() ? validateContactDraft(this.draft()) : {},
  );

  protected readonly hasErrors = computed(() => Object.keys(this.errors()).length > 0);

  protected readonly hasEmptyRequiredField = computed(() => {
    const current = this.draft();
    return (
      !current.fullName.trim() ||
      !current.contactInfo.trim() ||
      !current.subject.trim() ||
      !current.message.trim()
    );
  });

  protected updateField<K extends keyof ContactDraft>(field: K, event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.draft.update((current) => ({ ...current, [field]: value }));
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitAttempted.set(true);
    if (Object.keys(validateContactDraft(this.draft())).length > 0) {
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
