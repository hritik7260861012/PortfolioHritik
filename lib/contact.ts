import type { TranslationKey } from "@/lib/i18n/config";

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  subjectMin: 3,
  subjectMax: 160,
  messageMin: 20,
  messageMax: 5000,
} as const;

export type ContactValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactField = keyof ContactValues;

export type ContactErrorCode =
  | "nameRequired"
  | "nameShort"
  | "emailRequired"
  | "emailInvalid"
  | "subjectRequired"
  | "subjectShort"
  | "messageRequired"
  | "messageShort"
  | "messageLong";

export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const contactErrorKeys: Record<ContactErrorCode, TranslationKey> = {
  nameRequired: "contact.validation.nameRequired",
  nameShort: "contact.validation.nameShort",
  emailRequired: "contact.validation.emailRequired",
  emailInvalid: "contact.validation.emailInvalid",
  subjectRequired: "contact.validation.subjectRequired",
  subjectShort: "contact.validation.subjectShort",
  messageRequired: "contact.validation.messageRequired",
  messageShort: "contact.validation.messageShort",
  messageLong: "contact.validation.messageLong",
};

// Pragmatic email check: rejects the common mistakes without pretending to be RFC-perfect.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "nameRequired";
  else if (name.length < CONTACT_LIMITS.nameMin) errors.name = "nameShort";
  else if (name.length > CONTACT_LIMITS.nameMax) errors.name = "nameShort";

  if (!email) errors.email = "emailRequired";
  else if (!isValidEmail(email)) errors.email = "emailInvalid";

  if (!subject) errors.subject = "subjectRequired";
  else if (subject.length < CONTACT_LIMITS.subjectMin) errors.subject = "subjectShort";
  else if (subject.length > CONTACT_LIMITS.subjectMax) errors.subject = "subjectShort";

  if (!message) errors.message = "messageRequired";
  else if (message.length < CONTACT_LIMITS.messageMin) errors.message = "messageShort";
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = "messageLong";

  return errors;
}
