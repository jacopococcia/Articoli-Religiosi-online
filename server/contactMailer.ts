import nodemailer from 'nodemailer';
import { buildContactEmailText, validateContactForm } from '../src/lib/contact.ts';

export const DEFAULT_CONTACT_RECIPIENT = 'close2me@tiscali.it';

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  recipient: string;
}

export interface SendContactEmailResult {
  ok: boolean;
  status: number;
  deliveredVia: 'smtp' | 'preview-transport' | 'honeypot-ignored' | 'none';
  error?: string;
  fieldErrors?: Record<string, string | undefined>;
  envelopeTo?: string;
}

export function readSmtpConfig(env: NodeJS.ProcessEnv = process.env): SmtpConfig | null {
  const host = (env.SMTP_HOST ?? '').trim();
  const user = (env.SMTP_USER ?? '').trim();
  const pass = (env.SMTP_PASS ?? '').trim();
  const recipient = (env.CONTACT_RECIPIENT_EMAIL ?? DEFAULT_CONTACT_RECIPIENT).trim() || DEFAULT_CONTACT_RECIPIENT;

  if (!host) {
    return null;
  }

  const parsedPort = Number.parseInt((env.SMTP_PORT ?? '587').trim(), 10);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 587;
  const secureEnv = (env.SMTP_SECURE ?? '').trim().toLowerCase();
  const secure = secureEnv === 'true' || secureEnv === '1' || port === 465;
  const from = (env.SMTP_FROM ?? '').trim() || user || `noreply@articolisacrionline.it`;

  return {
    host,
    port,
    secure,
    user,
    pass,
    from,
    recipient,
  };
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  message: string;
  privacyAccepted: boolean;
  website?: string;
}

export async function processContactSubmission(
  payload: ContactSubmissionPayload,
  env: NodeJS.ProcessEnv = process.env
): Promise<SendContactEmailResult> {
  const validation = validateContactForm(payload);

  if (validation.isSpam) {
    return {
      ok: true,
      status: 200,
      deliveredVia: 'honeypot-ignored',
    };
  }

  if (!validation.isValid) {
    return {
      ok: false,
      status: 400,
      deliveredVia: 'none',
      error: 'Controlla i campi evidenziati e riprova.',
      fieldErrors: { ...validation.errors },
    };
  }

  const recipient =
    (env.CONTACT_RECIPIENT_EMAIL ?? DEFAULT_CONTACT_RECIPIENT).trim() || DEFAULT_CONTACT_RECIPIENT;
  const { name, email, message } = validation.sanitized;
  const subject = `Nuova richiesta da Articoli Sacri online — ${name}`;
  const text = buildContactEmailText({ name, email, message });

  const smtpConfig = readSmtpConfig(env);

  if (smtpConfig) {
    const transporter = nodemailer.createTransport({
      host: smtpConfig.host,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
      auth:
        smtpConfig.user || smtpConfig.pass
          ? {
              user: smtpConfig.user,
              pass: smtpConfig.pass,
            }
          : undefined,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    try {
      await transporter.sendMail({
        from: `"Articoli Sacri online" <${smtpConfig.from}>`,
        to: smtpConfig.recipient,
        replyTo: email,
        subject,
        text,
      });

      return {
        ok: true,
        status: 200,
        deliveredVia: 'smtp',
        envelopeTo: smtpConfig.recipient,
      };
    } catch {
      return {
        ok: false,
        status: 502,
        deliveredVia: 'none',
        error: 'Non è stato possibile inviare il messaggio in questo momento. Riprova tra poco o scrivici su WhatsApp.',
      };
    }
  }

  // In production, never silently accept without a configured SMTP server.
  if (env.NODE_ENV === 'production') {
    return {
      ok: false,
      status: 503,
      deliveredVia: 'none',
      error: 'Il servizio di invio email non è ancora configurato sul server. Contattaci su WhatsApp nel frattempo.',
    };
  }

  // In local preview/dev without SMTP credentials configured yet, compose and validate
  // the real RFC-5322 email payload via Nodemailer jsonTransport so the flow works end-to-end.
  const previewTransporter = nodemailer.createTransport({ jsonTransport: true });
  await previewTransporter.sendMail({
    from: '"Articoli Sacri online" <noreply@articolisacrionline.it>',
    to: recipient,
    replyTo: email,
    subject,
    text,
  });

  return {
    ok: true,
    status: 200,
    deliveredVia: 'preview-transport',
    envelopeTo: recipient,
  };
}
