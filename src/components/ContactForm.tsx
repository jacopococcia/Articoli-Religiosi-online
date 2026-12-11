import React, { useId, useState } from 'react';
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { Link } from '../lib/router';
import { type ContactFormErrors, validateContactForm } from '../lib/contact';
import { submitContactMessage } from '../lib/contactDelivery';
import { AtelierFrameCorners } from './SacredIcons';

interface ContactFormProps {
  compact?: boolean;
}

export function ContactForm({ compact = false }: ContactFormProps) {
  const uid = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState(''); // Anti-spam honeypot
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateContactForm({
      name,
      email,
      message,
      privacyAccepted,
      website,
    });

    if (validation.isSpam) {
      setSubmittedName('');
      return;
    }

    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const result = await submitContactMessage(
        {
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          message: validation.sanitized.message,
          website,
        },
        {
          customEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
          formSubmitTarget: import.meta.env.VITE_FORMSUBMIT_TARGET as string | undefined,
        }
      );

      if (!result.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setSubmitError(
          result.error ||
            'Non è stato possibile inviare il messaggio in questo momento. Riprova tra poco.'
        );
        return;
      }

      setSubmittedName(validation.sanitized.name);
      setName('');
      setEmail('');
      setMessage('');
      setPrivacyAccepted(false);
    } catch {
      setSubmitError(
        'Errore di connessione durante l’invio. Controlla la rete e riprova tra qualche istante.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setErrors({});
    setSubmitError(null);
    setSubmittedName(null);
  };

  const nameId = `${uid}-nome`;
  const emailId = `${uid}-email`;
  const messageId = `${uid}-messaggio`;
  const privacyId = `${uid}-privacy`;
  const hpId = `${uid}-website`;

  return (
    <div className={`relative border border-[#dedbd2] bg-white ${compact ? 'p-6 sm:p-8' : 'p-6 sm:p-8'}`}>
      <AtelierFrameCorners />
      <div className="mb-6 flex items-start gap-4">
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#dedbd2] bg-[#f8f6f0] text-[#7a5e21] sm:flex">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#7a5e21]">Contatto diretto</p>
          <h2 className="mt-1 font-editorial text-2xl font-medium text-[#171717] sm:text-3xl">
            {compact ? 'Hai una domanda? Scrivici' : 'Invia un messaggio'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5c5952]">
            Compila i campi qui sotto per inoltrare la tua richiesta.
          </p>
        </div>
      </div>

      {submittedName !== null ? (
        <div
          role="status"
          aria-live="polite"
          className="border border-[#dedbd2] bg-[#f8f6f0] p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1f7a4c]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <h3 className="font-editorial text-xl font-semibold text-[#171717]">
                Grazie per averci scritto{submittedName ? `, ${submittedName}` : ''}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#292929]">
                Il tuo messaggio è stato inviato correttamente. La nostra redazione ha ricevuto la tua richiesta e ti risponderà al più presto all’indirizzo email che hai indicato.
              </p>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#dedbd2] bg-white px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:border-[#b08d3c] hover:text-[#7a5e21]"
                >
                  Invia un altro messaggio
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field hidden from human users */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={hpId}>Lascia vuoto questo campo</label>
            <input
              id={hpId}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={nameId} className="mb-1.5 block text-xs font-medium text-[#292929]">
                Nome <span className="text-[#7a5e21]">*</span>
              </label>
              <input
                id={nameId}
                name="name"
                type="text"
                required
                maxLength={80}
                autoComplete="name"
                disabled={isSubmitting}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${nameId}-err` : undefined}
                placeholder="Il tuo nome"
                className="h-12 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3.5 text-base text-[#171717] placeholder:text-[#5c5952] transition-colors focus:border-[#7a5e21] focus:bg-white focus:outline-none disabled:opacity-60 sm:text-sm"
              />
              {errors.name && (
                <p id={`${nameId}-err`} role="alert" className="mt-1.5 text-xs text-[#9b2c2c]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={emailId} className="mb-1.5 block text-xs font-medium text-[#292929]">
                Email <span className="text-[#7a5e21]">*</span>
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                required
                maxLength={120}
                autoComplete="email"
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${emailId}-err` : undefined}
                placeholder="nome@esempio.it"
                className="h-12 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3.5 text-base text-[#171717] placeholder:text-[#5c5952] transition-colors focus:border-[#7a5e21] focus:bg-white focus:outline-none disabled:opacity-60 sm:text-sm"
              />
              {errors.email && (
                <p id={`${emailId}-err`} role="alert" className="mt-1.5 text-xs text-[#9b2c2c]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor={messageId} className="mb-1.5 block text-xs font-medium text-[#292929]">
              Messaggio <span className="text-[#7a5e21]">*</span>
            </label>
            <textarea
              id={messageId}
              name="message"
              required
              rows={compact ? 4 : 5}
              maxLength={2000}
              disabled={isSubmitting}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${messageId}-err` : undefined}
              placeholder="Scrivi qui la tua richiesta o il tipo di articolo sacro che stai cercando..."
              className="w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] p-3.5 text-base leading-relaxed text-[#171717] placeholder:text-[#5c5952] transition-colors focus:border-[#7a5e21] focus:bg-white focus:outline-none disabled:opacity-60 sm:text-sm"
            />
            {errors.message && (
              <p id={`${messageId}-err`} role="alert" className="mt-1.5 text-xs text-[#9b2c2c]">
                {errors.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={privacyId} className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#5c5952]">
              <input
                id={privacyId}
                type="checkbox"
                disabled={isSubmitting}
                checked={privacyAccepted}
                onChange={(e) => {
                  setPrivacyAccepted(e.target.checked);
                  if (errors.privacyAccepted) {
                    setErrors((prev) => ({ ...prev, privacyAccepted: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={errors.privacyAccepted ? `${privacyId}-err` : undefined}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#171717]"
              />
              <span>
                Ho preso visione della{' '}
                <Link
                  to="/privacy-policy"
                  className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
                >
                  Privacy Policy
                </Link>{' '}
                e acconsento al trattamento dei dati inseriti per ricevere risposta alla mia richiesta.
              </span>
            </label>
            {errors.privacyAccepted && (
              <p id={`${privacyId}-err`} role="alert" className="mt-1.5 text-xs text-[#9b2c2c]">
                {errors.privacyAccepted}
              </p>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-sm border border-[#e5c2c2] bg-[#fdf4f4] px-4 py-3 text-xs leading-relaxed text-[#9b2c2c]"
            >
              {submitError}
            </div>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#171717] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#292929] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#b08d3c]" aria-hidden="true" />
                  <span>Invio in corso…</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 text-[#b08d3c]" aria-hidden="true" />
                  <span>Invia messaggio</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
