export interface ContactDraft {
  readonly fullName: string;
  readonly contactInfo: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactErrors = Partial<Record<keyof ContactDraft, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s\-()]{8,20}$/;

export function validateContactDraft(draft: ContactDraft): ContactErrors {
  const errors: ContactErrors = {};
  if (!draft.fullName.trim()) {
    errors.fullName = 'وارد کردن نام و نام خانوادگی الزامی است.';
  }
  const contact = draft.contactInfo.trim();
  if (!contact) {
    errors.contactInfo = 'وارد کردن ایمیل یا شماره تماس الزامی است.';
  } else if (!EMAIL_PATTERN.test(contact) && !PHONE_PATTERN.test(contact)) {
    errors.contactInfo = 'لطفاً یک ایمیل یا شماره تماس معتبر وارد کنید.';
  }
  if (!draft.subject.trim()) {
    errors.subject = 'وارد کردن موضوع پیام الزامی است.';
  }
  if (draft.message.trim().length < 10) {
    errors.message = 'لطفاً متن پیام را حداقل در ۱۰ کاراکتر بنویسید.';
  }
  return errors;
}
