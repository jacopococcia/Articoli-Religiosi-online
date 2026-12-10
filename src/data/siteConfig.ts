function readEnv(key: string, fallback: string): string {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const val = env?.[key];
  return val && val.trim().length > 0 ? val.trim() : fallback;
}

export const SITE_CONFIG = {
  siteName: readEnv('VITE_SITE_NAME', 'Articoli Sacri online'),
  tagline: 'Guida agli oggetti sacri e ai regali religiosi disponibili su Amazon.it',
  siteUrl: readEnv('VITE_SITE_URL', 'https://www.esempio-articolisacrionline.it'),
  amazonAffiliateTag: readEnv('VITE_AMAZON_AFFILIATE_TAG', '280177-21'),
  locale: 'it_IT',
  language: 'it',
  owner: {
    name: readEnv('VITE_OWNER_NAME', '[Nome e Cognome o Ragione Sociale del Titolare]'),
    vat: readEnv('VITE_OWNER_VAT', '[Partita IVA, se applicabile]'),
    email: readEnv('VITE_OWNER_EMAIL', '[info@tuodominio.it]'),
    address: readEnv('VITE_OWNER_ADDRESS', '[Indirizzo completo, CAP, Città, Italia]'),
    domain: readEnv('VITE_SITE_URL', 'https://www.esempio-articolisacrionline.it'),
    hostingProvider: readEnv('VITE_HOSTING_PROVIDER', '[Provider Hosting da configurare]'),
    analyticsProvider: readEnv('VITE_ANALYTICS_PROVIDER', '[Nessuno strumento attivo senza consenso]'),
    cmpProvider: readEnv('VITE_CMP_PROVIDER', '[CMP conforme alle Linee Guida Garante Privacy]'),
  },
  disclosures: {
    amazonMandatory:
      'In qualità di Affiliato Amazon io ricevo un guadagno dagli acquisti idonei.',
    editorialTransparency:
      'Alcuni link presenti su questo sito sono link di affiliazione verso Amazon.it. Se effettui un acquisto tramite questi collegamenti, il sito può ricevere una commissione, senza alcun costo aggiuntivo per te.',
    priceAndAvailabilityNotice:
      'Consulta la scheda Amazon per verificare prezzo, disponibilità, materiali e dettagli aggiornati.',
    demoNotice:
      'Catalogo dimostrativo: le schede attualmente visibili sono esempi editoriali contrassegnati chiaramente e non rappresentano offerte commerciali verificate. I pulsanti indirizzano a ricerche pertinenti su Amazon.it con il codice affiliato configurato.',
  },
} as const;
