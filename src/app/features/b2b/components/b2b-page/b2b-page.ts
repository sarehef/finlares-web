import { Component, ElementRef, computed, inject, signal } from '@angular/core';

import {
  B2B_CHANNEL_LABELS,
  B2bChannelChoice,
  B2bInquiryDraft,
  B2bInquiryErrors,
  validateB2bInquiry,
} from '../../models/b2b.model';
import { B2bContent } from '../../services/b2b-content';

const EMPTY_DRAFT: B2bInquiryDraft = {
  organizationName: '',
  contactName: '',
  contactInfo: '',
  channel: 'api',
  message: '',
};

/** Enterprise B2B solutions overview and contact/demo inquiry form. */
@Component({
  selector: 'app-b2b-page',
  templateUrl: './b2b-page.html',
  styleUrl: './b2b-page.scss',
})
export default class B2bPage {
  private readonly content = inject(B2bContent);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly solutions = this.content.solutions;
  protected readonly audiencePoints = this.content.audiencePoints;

  protected readonly draft = signal<B2bInquiryDraft>(EMPTY_DRAFT);
  protected readonly submitAttempted = signal(false);
  protected readonly submittedDraft = signal<B2bInquiryDraft | null>(null);

  protected readonly errors = computed<B2bInquiryErrors>(() =>
    this.submitAttempted() ? validateB2bInquiry(this.draft()) : {},
  );

  protected readonly hasErrors = computed(() => Object.keys(this.errors()).length > 0);

  protected readonly channelLabel = (channel: B2bChannelChoice): string =>
    B2B_CHANNEL_LABELS[channel];

  protected updateField<K extends keyof B2bInquiryDraft>(
    field: K,
    event: Event,
  ): void {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement)
      .value as B2bInquiryDraft[K];
    this.draft.update((current) => ({ ...current, [field]: value }));
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitAttempted.set(true);

    const validationErrors = validateB2bInquiry(this.draft());
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidId = validationErrors.organizationName
        ? '#b2b-org'
        : validationErrors.contactName
          ? '#b2b-name'
          : validationErrors.contactInfo
            ? '#b2b-contact'
            : '#b2b-message';
      this.host.nativeElement.querySelector<HTMLElement>(firstInvalidId)?.focus();
      return;
    }

    this.submittedDraft.set({ ...this.draft() });
  }

  protected resetForm(): void {
    this.draft.set(EMPTY_DRAFT);
    this.submitAttempted.set(false);
    this.submittedDraft.set(null);
  }
}
