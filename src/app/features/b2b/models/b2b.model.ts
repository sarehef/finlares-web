export type B2bChannelChoice = 'api' | 'plugin' | 'both';

export interface B2bSolution {
  readonly id: 'api' | 'plugin';
  readonly title: string;
  readonly technicalLabel?: string;
  readonly phaseLabel: string;
  readonly description: string;
  readonly capabilities: readonly string[];
  readonly pricingNote: string;
}

export interface IntegrationPoint {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface B2bInquiryDraft {
  readonly organizationName: string;
  readonly contactName: string;
  readonly contactInfo: string;
  readonly channel: B2bChannelChoice;
  readonly message: string;
}

export type B2bInquiryField = keyof B2bInquiryDraft;

export type B2bInquiryErrors = Partial<Record<B2bInquiryField, string>>;

export const B2B_CHANNEL_LABELS: Readonly<Record<B2bChannelChoice, string>> = {
  api: 'API هوش مالی سازمانی (بر پایه توکن)',
  plugin: 'پلاگین کپی‌تریدینگ سازمانی',
  both: 'هر دو سرویس سازمانی',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s\-()]{8,20}$/;

export function validateB2bInquiry(draft: B2bInquiryDraft): B2bInquiryErrors {
  const errors: B2bInquiryErrors = {};

  if (!draft.organizationName.trim()) {
    errors.organizationName = 'وارد کردن نام سازمان الزامی است.';
  }
  if (!draft.contactName.trim()) {
    errors.contactName = 'وارد کردن نام و نام خانوادگی الزامی است.';
  }

  const contact = draft.contactInfo.trim();
  if (!contact) {
    errors.contactInfo = 'وارد کردن ایمیل یا شماره تماس سازمانی الزامی است.';
  } else if (!EMAIL_PATTERN.test(contact) && !PHONE_PATTERN.test(contact)) {
    errors.contactInfo = 'لطفاً یک ایمیل یا شماره تماس معتبر وارد کنید.';
  }

  if (draft.message.trim().length < 10) {
    errors.message = 'لطفاً نیاز یا کاربرد مورد نظر خود را حداقل در ۱۰ کاراکتر توضیح دهید.';
  }

  return errors;
}
