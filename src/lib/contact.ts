// Pure validation for the contact form, shared by the server action and tests.

export type ContactInput = { name: string; contact: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Indian or international phone: digits with optional +, spaces, dashes; 10–15 digits.
const PHONE = /^\+?[\d\s-]{10,20}$/;

export function validateContact(raw: Record<string, unknown>): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const str = (k: string) => (typeof raw[k] === 'string' ? (raw[k] as string).trim() : '');
  const data = { name: str('name'), contact: str('contact'), message: str('message') };
  const errors: ContactErrors = {};

  if (data.name.length < 2) errors.name = 'Please tell us your name.';
  else if (data.name.length > 80) errors.name = 'Please keep your name under 80 characters.';

  const digits = data.contact.replace(/\D/g, '');
  const isEmail = EMAIL.test(data.contact);
  const isPhone = PHONE.test(data.contact) && digits.length >= 10 && digits.length <= 15;
  if (!data.contact) errors.contact = 'Add an email or phone number so we can reply.';
  else if (!isEmail && !isPhone) errors.contact = 'That doesn’t look like a valid email or phone number.';

  if (data.message.length < 10) errors.message = 'Please write a little more (at least 10 characters).';
  else if (data.message.length > 2000) errors.message = 'Please keep your message under 2000 characters.';

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export const contactConfigured = () => !!(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
