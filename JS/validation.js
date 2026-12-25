// Input validation for the newsletter and the demo checkout form.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?\d{8,15}$/;
const PHONE_SEPARATORS = /[\s\-()]/g;
const EMAIL_MAX_LENGTH = 254;

const TEXT_RULES = Object.freeze({
  name: { min: 2, max: 60, message: 'اكتب اسمك الكامل (حرفان على الأقل).' },
  city: { min: 2, max: 50, message: 'اكتب اسم المدينة.' },
  address: { min: 8, max: 160, message: 'اكتب عنوانًا أوضح (8 أحرف على الأقل).' },
});

/** @param {unknown} value @returns {boolean} */
export function isValidEmail(value) {
  const text = String(value ?? '').trim();
  return text.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(text);
}

/** @param {unknown} value @returns {boolean} */
export function isValidPhone(value) {
  return PHONE_PATTERN.test(String(value ?? '').replace(PHONE_SEPARATORS, ''));
}

/**
 * @param {Record<string, unknown>} fields name, email, phone, city, address.
 * @returns {Record<string, string>} Error message per invalid field; empty when valid.
 * @example validateCheckout({ name: '' }).name // Arabic error text
 */
export function validateCheckout(fields) {
  const errors = {};
  for (const [field, { min, max, message }] of Object.entries(TEXT_RULES)) {
    const length = String(fields[field] ?? '').trim().length;
    if (length < min || length > max) errors[field] = message;
  }
  if (!isValidEmail(fields.email)) errors.email = 'البريد الإلكتروني غير صحيح.';
  if (!isValidPhone(fields.phone)) errors.phone = 'رقم الهاتف من 8 إلى 15 رقمًا.';
  return errors;
}
