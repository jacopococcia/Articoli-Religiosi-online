export const WHATSAPP_DISPLAY_NUMBER = '+573159530496';
export const WHATSAPP_WA_ME_DIGITS = '573159530496';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
  privacyAccepted: boolean;
  website?: string; // Honeypot field
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
  privacyAccepted?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  isSpam: boolean;
  sanitized: {
    name: string;
    email: string;
    message: string;
  };
  errors: ContactFormErrors;
}

const STRICT_EMAIL_REGEX = /^[^\s@<>()[\]\\,;:\"]+@[^\s@<>()[\]\\,;:\"]+\.[^\s@<>()[\]\\,;:\"]{2,}$/;

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n\0\x08\x0B\x0C\x1F\x7F]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function sanitizeMessageBody(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[\0\x08\x0B\x0C\x1F\x7F]/g, '')
    .trim();
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const isSpam = Boolean(input.website && input.website.trim().length > 0);
  const name = stripHeaderControlChars(input.name ?? '');
  const email = stripHeaderControlChars(input.email ?? '');
  const message = sanitizeMessageBody(input.message ?? '');
  const errors: ContactFormErrors = {};

  if (name.length < 2) {
    errors.name = 'Inserisci il tuo nome (almeno 2 caratteri).';
  } else if (name.length > 80) {
    errors.name = 'Il nome può contenere al massimo 80 caratteri.';
  }

  if (!email) {
    errors.email = 'Inserisci un indirizzo email valido.';
  } else if (email.length > 120 || !STRICT_EMAIL_REGEX.test(email)) {
    errors.email = 'Controlla il formato dell’indirizzo email.';
  }

  if (message.length < 10) {
    errors.message = 'Scrivi un messaggio di almeno 10 caratteri.';
  } else if (message.length > 2000) {
    errors.message = 'Il messaggio può contenere al massimo 2000 caratteri.';
  }

  if (!input.privacyAccepted) {
    errors.privacyAccepted = 'Conferma di aver preso visione della Privacy Policy per inviare il messaggio.';
  }

  return {
    isValid: !isSpam && Object.keys(errors).length === 0,
    isSpam,
    sanitized: { name, email, message },
    errors,
  };
}

export function buildContactEmailText(data: { name: string; email: string; message: string }): string {
  const safeName = stripHeaderControlChars(data.name);
  const safeEmail = stripHeaderControlChars(data.email);
  const safeMessage = sanitizeMessageBody(data.message);
  return [
    `Nome: ${safeName}`,
    `Email: ${safeEmail}`,
    '',
    'Messaggio:',
    safeMessage,
    '',
    '---',
    'Inviato tramite Articoli Sacri online',
  ].join('\n');
}

export function buildWhatsAppChatUrl(
  prefillMessage = 'Buongiorno, vorrei informazioni su un articolo presente su Articoli Sacri online.'
): string {
  const cleanMsg = stripHeaderControlChars(prefillMessage).slice(0, 300);
  return `https://wa.me/${WHATSAPP_WA_ME_DIGITS}?text=${encodeURIComponent(cleanMsg)}`;
}
