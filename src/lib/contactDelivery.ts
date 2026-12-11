import type { ContactFormErrors } from './contact.ts';

export interface ContactSubmissionData {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export interface ContactDeliveryResult {
  ok: boolean;
  error?: string;
  fieldErrors?: ContactFormErrors;
  needsActivation?: boolean;
}

export interface ContactDeliveryOptions {
  hostname?: string;
  customEndpoint?: string;
  formSubmitTarget?: string;
  fetchFn?: typeof fetch;
}

// Destination token for static hosts (GitHub Pages) where Node /api/contact is unavailable.
// Never displayed in the UI; can be overridden with FormSubmit's opaque hash via VITE_FORMSUBMIT_TARGET.
const DEFAULT_STATIC_RELAY_PARTS = ['close2me', 'tiscali.it'] as const;

function getStaticRelayTarget(override?: string): string {
  const clean = (override ?? '').trim();
  if (clean) return clean;
  return `${DEFAULT_STATIC_RELAY_PARTS[0]}@${DEFAULT_STATIC_RELAY_PARTS[1]}`;
}

export function isStaticPagesHost(hostname: string): boolean {
  const lower = (hostname ?? '').trim().toLowerCase();
  return (
    lower.endsWith('.github.io') ||
    lower === 'www.articolisacri.online' ||
    lower === 'articolisacri.online'
  );
}

async function sendViaFormSubmit(
  data: ContactSubmissionData,
  target: string,
  fetchFn: typeof fetch
): Promise<ContactDeliveryResult> {
  const url = `https://formsubmit.co/ajax/${encodeURIComponent(target)}`;
  const response = await fetchFn(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      message: data.message,
      _subject: `Nuova richiesta da Articoli Sacri online — ${data.name}`,
      _replyto: data.email,
      _captcha: 'false',
      _template: 'table',
      _honey: data.website ?? '',
    }),
  });

  const payload = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  const isSuccess =
    response.ok && (payload?.success === true || payload?.success === 'true');

  if (isSuccess) {
    return { ok: true };
  }

  const msg = typeof payload?.message === 'string' ? payload.message : '';
  if (/activat/i.test(msg)) {
    return {
      ok: false,
      needsActivation: true,
      error:
        'Il modulo è in attesa di conferma iniziale: apri l’email di attivazione appena ricevuta nella casella della redazione, clicca su “Activate Form” e poi riprova l’invio.',
    };
  }

  return {
    ok: false,
    error:
      'Non è stato possibile inviare il messaggio in questo momento. Riprova tra poco oppure scrivici su WhatsApp.',
  };
}

export async function submitContactMessage(
  data: ContactSubmissionData,
  options: ContactDeliveryOptions = {}
): Promise<ContactDeliveryResult> {
  const fetchFn = options.fetchFn ?? fetch;
  const hostname =
    options.hostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '');
  const customEndpoint = (options.customEndpoint ?? '').trim();
  const staticTarget = getStaticRelayTarget(options.formSubmitTarget);

  // 1. Explicit external endpoint configured via VITE_CONTACT_ENDPOINT
  if (customEndpoint) {
    const response = await fetchFn(customEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        message: data.message,
        privacyAccepted: true,
        website: data.website ?? '',
      }),
    });

    const body = (await response.json().catch(() => null)) as {
      ok?: boolean;
      success?: boolean | string;
      error?: string;
      fieldErrors?: ContactFormErrors;
    } | null;

    if (response.ok && (body?.ok === true || body?.success === true || body?.success === 'true')) {
      return { ok: true };
    }

    return {
      ok: false,
      fieldErrors: body?.fieldErrors,
      error:
        body?.error ||
        'Non è stato possibile inviare il messaggio in questo momento. Riprova tra poco.',
    };
  }

  // 2. GitHub Pages static hosting: send directly via FormSubmit AJAX (no Node server on *.github.io)
  if (isStaticPagesHost(hostname)) {
    return sendViaFormSubmit(data, staticTarget, fetchFn);
  }

  // 3. Full-stack Node/Express server (/api/contact), with automatic fallback to FormSubmit if static host returns 404/405
  const apiResponse = await fetchFn('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      message: data.message,
      privacyAccepted: true,
      website: data.website ?? '',
    }),
  });

  if (apiResponse.status === 404 || apiResponse.status === 405) {
    return sendViaFormSubmit(data, staticTarget, fetchFn);
  }

  const apiData = (await apiResponse.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
    fieldErrors?: ContactFormErrors;
  } | null;

  if (apiResponse.ok && apiData?.ok) {
    return { ok: true };
  }

  return {
    ok: false,
    fieldErrors: apiData?.fieldErrors,
    error:
      apiData?.error ||
      'Non è stato possibile inviare il messaggio in questo momento. Riprova tra poco.',
  };
}
