import { SITE_CONFIG } from './siteConfig';
import type { LegalPageContent } from '../types/catalog';

const o = SITE_CONFIG.owner;

export const LEGAL_PAGES: Record<string, LegalPageContent> = {
  'chi-siamo': {
    slug: 'chi-siamo',
    title: 'Chi siamo',
    metaTitle: `Chi siamo | ${SITE_CONFIG.siteName}`,
    metaDescription: `Scopri il progetto editoriale ${SITE_CONFIG.siteName}: selezione ordinata di oggetti sacri e regali religiosi disponibili su Amazon.it.`,
    lastUpdated: '10 dicembre 2026',
    intro: `${SITE_CONFIG.siteName} è un sito editoriale italiano indipendente dedicato all’orientamento nella scelta di oggetti sacri, articoli religiosi e idee regalo per le ricorrenze cristiane disponibili su Amazon.it.`,
    sections: [
      {
        heading: 'Il nostro approccio editoriale',
        paragraphs: [
          'Cercare un rosario, una medaglietta per il battesimo, un crocifisso per la casa o un pensiero per padrini e madrine su un grande catalogo online può risultare dispersivo. Il nostro obiettivo è organizzare le principali tipologie di prodotto per categoria, occasione e destinatario, offrendo guide chiare e rispettose.',
          'Adottiamo un linguaggio sobrio e informativo: non vendiamo direttamente alcun articolo, non formuliamo promesse spirituali o miracolistiche e non utilizziamo tecniche commerciali basate su urgenza artificiale.',
        ],
      },
      {
        heading: 'Come si sostiene il progetto',
        paragraphs: [
          `${SITE_CONFIG.disclosures.editorialTransparency}`,
          `${SITE_CONFIG.disclosures.amazonMandatory}`,
        ],
      },
      {
        heading: 'Titolare e riferimenti configurabili',
        paragraphs: [
          'Prima della messa online definitiva, i seguenti dati identificativi del titolare devono essere compilati con le informazioni reali tramite le variabili d’ambiente o il file di configurazione del sito:',
        ],
        bullets: [
          `Titolare del sito: ${o.name}`,
          `Partita IVA (se applicabile): ${o.vat}`,
          `Email di contatto: ${o.email}`,
          `Sede / Indirizzo: ${o.address}`,
          `Dominio: ${o.domain}`,
        ],
      },
    ],
  },
  'informativa-affiliazione': {
    slug: 'informativa-affiliazione',
    title: 'Informativa sui link affiliati',
    metaTitle: `Informativa sui link affiliati Amazon | ${SITE_CONFIG.siteName}`,
    metaDescription: `Trasparenza sul Programma Affiliazione Amazon EU e sull’uso dei link affiliati con codice associato su ${SITE_CONFIG.siteName}.`,
    lastUpdated: '10 dicembre 2026',
    intro: `La trasparenza verso chi legge è parte integrante del nostro progetto editoriale. In questa pagina spieghiamo in modo chiaro come funzionano i link esterni verso Amazon.it presenti su ${SITE_CONFIG.siteName}.`,
    sections: [
      {
        heading: 'Dichiarazione richiesta dal Programma Affiliazione Amazon',
        paragraphs: [
          SITE_CONFIG.disclosures.amazonMandatory,
          SITE_CONFIG.disclosures.editorialTransparency,
        ],
      },
      {
        heading: 'Come riconoscere i link affiliati',
        paragraphs: [
          'Ogni pulsante o collegamento che rimanda a una scheda o a una ricerca su Amazon.it è chiaramente etichettato (ad esempio “Vedi su Amazon.it” o “Verifica su Amazon.it”), utilizza gli attributi HTML rel="sponsored noopener noreferrer" e apre direttamente il dominio ufficiale www.amazon.it senza mascheramenti o tecniche di cloaking.',
          `Il codice associato configurato a livello centralizzato è: ${SITE_CONFIG.amazonAffiliateTag}.`,
        ],
      },
      {
        heading: 'Prezzi, disponibilità e dati di prodotto',
        paragraphs: [
          'Non mostriamo prezzi, sconti, recensioni o stati di disponibilità se non provenienti da fonti ufficiali aggiornate in tempo reale. Le condizioni di vendita, i costi di spedizione, i materiali e le politiche di reso fanno sempre fede esclusivamente su Amazon.it al momento dell’acquisto.',
          'Le schede attualmente presenti nel prototipo sono esempi dimostrativi chiaramente contrassegnati come tali.',
        ],
      },
      {
        heading: 'Verifiche operative prima della pubblicazione',
        paragraphs: [
          'Prima di pubblicare il sito in produzione con un catalogo reale, il titolare deve verificare direttamente:',
        ],
        bullets: [
          'Le condizioni vigenti del Programma Affiliazione Amazon EU / PartnerNet Italia.',
          'L’uso di strumenti autorizzati Amazon (come Product Advertising API / Creators API) qualora si intendano importare prezzi, immagini o disponibilità reali.',
          'Gli obblighi fiscali, amministrativi e di trasparenza commerciale previsti dalla normativa italiana.',
          'L’aggiornamento di Privacy Policy, Cookie Policy e piattaforma di gestione del consenso (CMP).',
        ],
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    metaTitle: `Privacy Policy | ${SITE_CONFIG.siteName}`,
    metaDescription: `Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR) per ${SITE_CONFIG.siteName}.`,
    lastUpdated: '10 dicembre 2026',
    intro:
      'La presente informativa è resa ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR) e della normativa italiana vigente in materia di protezione dei dati personali. I campi tra parentesi quadre sono placeholder configurabili dal titolare prima della pubblicazione.',
    sections: [
      {
        heading: '1. Titolare del trattamento',
        paragraphs: [
          `Il Titolare del trattamento dei dati è ${o.name}, con sede in ${o.address}, contattabile all’indirizzo email ${o.email}.`,
        ],
      },
      {
        heading: '2. Principio di minimizzazione dei dati',
        paragraphs: [
          `${SITE_CONFIG.siteName} è progettato per non raccogliere dati personali non necessari. La consultazione del sito, l’utilizzo della ricerca interna e la navigazione delle guide editoriali non richiedono registrazione né conferimento di dati anagrafici.`,
        ],
      },
      {
        heading: '3. Dati tecnici di navigazione e hosting',
        paragraphs: [
          `I sistemi informatici e il provider di hosting (${o.hostingProvider}) possono acquisire, nel corso del loro normale esercizio, alcuni dati tecnici (come indirizzo IP, orario della richiesta e log di sicurezza) indispensabili per l’erogazione del servizio e la protezione dell’infrastruttura.`,
        ],
      },
      {
        heading: '4. Collegamenti esterni verso Amazon.it',
        paragraphs: [
          'Cliccando sui link affiliati presenti nelle pagine, l’utente lascia questo sito e accede ad Amazon.it. Da quel momento il trattamento dei dati personali e l’utilizzo di eventuali cookie di tracciamento dell’affiliazione sono disciplinati esclusivamente dall’informativa privacy di Amazon EU S.à r.l.',
        ],
      },
      {
        heading: '5. Strumenti analitici e consenso',
        paragraphs: [
          `Eventuali strumenti di analisi statistica (${o.analyticsProvider}) non vengono attivati in assenza di consenso esplicito dell’utente, ove richiesto dalle Linee Guida del Garante per la protezione dei dati personali.`,
        ],
      },
      {
        heading: '6. Diritti dell’interessato',
        paragraphs: [
          `Ai sensi degli articoli 15-22 del GDPR, l’interessato può esercitare in qualsiasi momento i diritti di accesso, rettifica, cancellazione, limitazione, opposizione e reclamo al Garante per la protezione dei dati personali scrivendo a ${o.email}.`,
        ],
      },
    ],
  },
  'cookie-policy': {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    metaTitle: `Cookie Policy | ${SITE_CONFIG.siteName}`,
    metaDescription: `Informativa estesa sull’utilizzo dei cookie tecnici, preferenze di consenso e link di terze parti su ${SITE_CONFIG.siteName}.`,
    lastUpdated: '10 dicembre 2026',
    intro:
      'Questa informativa descrive le tipologie di cookie e tecnologie di archiviazione locale utilizzate dal sito, in conformità al GDPR e alle Linee Guida del Garante Privacy italiano.',
    sections: [
      {
        heading: '1. Cookie e archiviazione tecnica necessaria',
        paragraphs: [
          'Il sito utilizza esclusivamente la memoria locale del browser (localStorage) per registrare la preferenza espressa dall’utente tramite il banner cookie, evitando di riproporlo ad ogni visita. Questi elementi tecnici sono necessari al corretto funzionamento e non profilano l’utente.',
        ],
      },
      {
        heading: '2. Cookie analitici opzionali',
        paragraphs: [
          `Eventuali strumenti analitici configurati dal titolare (${o.analyticsProvider}) restano disattivati per impostazione predefinita e possono essere attivati solo dopo consenso espresso dall’utente tramite il pannello delle preferenze (${o.cmpProvider}).`,
        ],
      },
      {
        heading: '3. Cookie di terze parti su Amazon.it',
        paragraphs: [
          'Questo sito non installa direttamente cookie di profilazione pubblicitaria. Tuttavia, quando l’utente sceglie di visitare Amazon.it tramite un link affiliato, Amazon può impostare propri cookie sul proprio dominio per registrare la provenienza della visita ai fini del Programma Affiliazione.',
        ],
      },
      {
        heading: '4. Modifica o revoca del consenso',
        paragraphs: [
          'Puoi rivedere o modificare le tue scelte in qualsiasi momento cliccando sul collegamento “Preferenze cookie” presente nel footer di ogni pagina oppure gestendo i cookie dalle impostazioni del tuo browser.',
        ],
      },
    ],
  },
  'termini-di-utilizzo': {
    slug: 'termini-di-utilizzo',
    title: 'Termini di utilizzo',
    metaTitle: `Termini di utilizzo | ${SITE_CONFIG.siteName}`,
    metaDescription: `Condizioni generali di consultazione e utilizzo dei contenuti editoriali di ${SITE_CONFIG.siteName}.`,
    lastUpdated: '10 dicembre 2026',
    intro: `L’accesso e la consultazione di ${SITE_CONFIG.siteName} implicano l’accettazione dei presenti termini di utilizzo.`,
    sections: [
      {
        heading: '1. Natura del servizio',
        paragraphs: [
          `${SITE_CONFIG.siteName} è un sito informativo ed editoriale che seleziona e descrive categorie di oggetti sacri e idee regalo rimandando a piattaforme esterne, in particolare Amazon.it. Il sito non è un negozio e-commerce, non gestisce pagamenti, spedizioni, fatturazione né resi.`,
        ],
      },
      {
        heading: '2. Proprietà intellettuale dei contenuti editoriali',
        paragraphs: [
          'I testi delle guide, l’organizzazione delle categorie e la struttura editoriale sono di titolarità del gestore del sito. Marchi, nomi commerciali e denominazioni di terze parti (incluso Amazon) appartengono ai rispettivi proprietari.',
        ],
      },
      {
        heading: '3. Limitazione di responsabilità',
        paragraphs: [
          'Pur ponendo cura nella redazione delle guide, il titolare non garantisce la continuità di disponibilità, la variazione di prezzo o le caratteristiche finali dei prodotti venduti da terzi su Amazon.it. Prima di ogni acquisto l’utente è invitato a verificare direttamente le informazioni ufficiali presso il venditore.',
        ],
      },
      {
        heading: '4. Legge applicabile',
        paragraphs: [
          'I presenti termini sono regolati dalla legge italiana. Eventuali aggiornamenti saranno pubblicati su questa pagina con indicazione della data di revisione.',
        ],
      },
    ],
  },
  disclaimer: {
    slug: 'disclaimer',
    title: 'Disclaimer',
    metaTitle: `Disclaimer e avvertenze | ${SITE_CONFIG.siteName}`,
    metaDescription: `Avvertenze sui contenuti editoriali, sulla natura dimostrativa del catalogo e sui collegamenti esterni di ${SITE_CONFIG.siteName}.`,
    lastUpdated: '10 dicembre 2026',
    intro:
      'In questa pagina raccogliamo le principali avvertenze relative ai contenuti informativi, al carattere religioso degli articoli descritti e ai collegamenti verso siti esterni.',
    sections: [
      {
        heading: '1. Contenuti informativi e rispetto della tradizione',
        paragraphs: [
          'Le guide pubblicate hanno scopo puramente orientativo e culturale per facilitare la scelta di oggetti legati alla tradizione cristiana. Il sito non esprime valutazioni teologiche vincolanti e non attribuisce agli oggetti proprietà miracolistiche, protettive o taumaturgiche.',
        ],
      },
      {
        heading: '2. Indipendenza da Amazon',
        paragraphs: [
          `${SITE_CONFIG.siteName} è un progetto editoriale indipendente che partecipa al Programma Affiliazione Amazon EU. Amazon e il logo Amazon sono marchi di Amazon.com, Inc. o delle sue società affiliate.`,
        ],
      },
      {
        heading: '3. Schede dimostrative',
        paragraphs: [
          SITE_CONFIG.disclosures.demoNotice,
        ],
      },
    ],
  },
};
