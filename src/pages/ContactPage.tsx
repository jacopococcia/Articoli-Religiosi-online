import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { buildWhatsAppChatUrl, WHATSAPP_DISPLAY_NUMBER } from '../lib/contact';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { Link } from '../lib/router';

export function ContactPage() {
  const o = SITE_CONFIG.owner;

  useEffect(() => {
    applyPageSeo({
      title: `Contatti | ${SITE_CONFIG.siteName}`,
      description: `Riferimenti redazionali e dati configurabili del titolare di ${SITE_CONFIG.siteName}.`,
      path: '/contatti',
      pageType: 'ContactPage',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Contatti' }],
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contatti' }]} />

      <div className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Riferimenti redazionali</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          Contatti
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#292929]">
          Per segnalazioni editoriali, consigli nella scelta o domande relative a trasparenza e privacy, puoi scriverci direttamente tramite il modulo qui sotto oppure avviare una chat su{' '}
          <a
            href={buildWhatsAppChatUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1f7a4c] underline underline-offset-4 hover:text-[#171717]"
          >
            WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
          </a>
          .
        </p>

        <div className="mt-8">
          <ContactForm />
        </div>

        <section className="mt-8 border border-[#dedbd2] bg-white p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Dati del titolare (placeholder configurabili)
          </h2>
          <p className="mt-2 text-xs text-[#5c5952]">
            Prima della pubblicazione online, sostituire i valori tra parentesi quadre tramite il file di configurazione ambiente (`.env`).
          </p>

          <dl className="mt-5 divide-y divide-[#dedbd2] text-sm">
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Titolare del sito</dt>
              <dd className="font-medium text-[#171717]">{o.name}</dd>
            </div>
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Email di contatto</dt>
              <dd className="font-medium text-[#171717]">{o.email}</dd>
            </div>
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Partita IVA</dt>
              <dd className="text-[#292929]">{o.vat}</dd>
            </div>
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Indirizzo</dt>
              <dd className="text-[#292929]">{o.address}</dd>
            </div>
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Dominio</dt>
              <dd className="text-[#292929]">{o.domain}</dd>
            </div>
            <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
              <dt className="text-[#5c5952]">Provider hosting</dt>
              <dd className="text-[#292929]">{o.hostingProvider}</dd>
            </div>
          </dl>
        </section>

        <section className="mt-8 border border-[#dedbd2] bg-[#f1ede4] p-6">
          <h2 className="font-editorial text-xl font-medium text-[#171717]">
            Assistenza su ordini, spedizioni e resi
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#292929]">
            {SITE_CONFIG.siteName} non gestisce vendite dirette. Per qualsiasi richiesta relativa a un ordine effettuato su Amazon.it (pagamenti, spedizioni, fatture, garanzia o resi) è necessario rivolgersi direttamente al Servizio Clienti di Amazon.it o al venditore indicato nell’ordine.
          </p>
          <p className="mt-3 text-xs text-[#5c5952]">
            Consulta anche la nostra{' '}
            <Link to="/privacy-policy" className="text-[#7a5e21] underline underline-offset-4">
              Privacy Policy
            </Link>{' '}
            e l’{' '}
            <Link to="/informativa-affiliazione" className="text-[#7a5e21] underline underline-offset-4">
              Informativa sui link affiliati
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
