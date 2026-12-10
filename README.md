# Articoli Sacri online — Guida agli Oggetti Sacri e Regali Religiosi su Amazon.it

Sito editoriale italiano, responsive e orientato alla SEO dedicato all'aggregazione ordinata di oggetti sacri, articoli religiosi e idee regalo per ricorrenze cristiane disponibili su Amazon.it, con gestione centralizzata del tag affiliato `280177-21`.

## 1. Avvio del progetto in locale

```bash
npm install
npm run dev
```

Build di produzione e verifica TypeScript:

```bash
npm run lint
npm run build
```

Test unitari della logica affiliata e del motore di ricerca italiano:

```bash
npx --yes tsx --test src/lib/amazonAffiliate.test.ts src/lib/search.test.ts
```

## 2. Configurazione delle variabili d'ambiente

Copiare `.env.example` in `.env` e compilare i dati reali del titolare prima della messa online:

- `VITE_SITE_URL`: dominio definitivo HTTPS (es. `https://www.tuodominio.it`)
- `VITE_AMAZON_AFFILIATE_TAG`: codice associato Amazon PartnerNet Italia (`280177-21`)
- `VITE_OWNER_NAME`, `VITE_OWNER_VAT`, `VITE_OWNER_EMAIL`, `VITE_OWNER_ADDRESS`
- `VITE_HOSTING_PROVIDER`, `VITE_ANALYTICS_PROVIDER`, `VITE_CMP_PROVIDER`

Aggiornare inoltre il dominio definitivo nei file statici `public/robots.txt` e `public/sitemap.xml`.

## 3. Sostituire i prodotti dimostrativi con dati reali Amazon.it

Tutte le schede attualmente presenti in `src/data/products.ts` sono chiaramente contrassegnate con `isExample: true`. Per passare a un catalogo reale:

1. Recuperare ASIN reali e verificati su Amazon.it tramite gli strumenti ufficiali Amazon PartnerNet / Creators API / Product Advertising API (PA-API 5.0), nel rispetto delle condizioni vigenti.
2. In `src/data/products.ts` (o tramite futuro CMS/database), aggiornare ciascun oggetto:
   - `asin`: ASIN reale di 10 caratteri alfanumerici (validato da `validateAsin()` in `src/lib/amazonAffiliate.ts`).
   - `isExample: false`: abilita automaticamente i link diretti `https://www.amazon.it/dp/${asin}?tag=280177-21`.
   - `imageUrl`: utilizzare esclusivamente immagini ottenute tramite API ufficiali Amazon o risorse con licenza verificata (mai scaricate/copiate manualmente da Amazon senza autorizzazione).
   - Non inserire prezzi statici, valutazioni o disponibilità manuali: mostrare prezzi solo se aggiornati in modo automatico e conforme alle policy Amazon, con relativa nota di variazione.
3. Solo quando i dati di prodotto (inclusi prezzo aggiornato e disponibilità) saranno completi e provenienti da fonte autorizzata, sarà possibile estendere `src/lib/seo.ts` con dati strutturati `Schema.org/Product`.

## 4. Verifiche obbligatorie prima della pubblicazione

Prima del rilascio in produzione verificare direttamente:

- Regole aggiornate del Programma Affiliazione Amazon EU / PartnerNet Italia e correttezza del tag `280177-21`.
- Modalità autorizzate da Amazon per ottenere e aggiornare immagini, prezzi e disponibilità.
- Obblighi fiscali, amministrativi e informativi del titolare del sito (Partita IVA, dati societari o personali, iscrizioni previste).
- Revisione legale di Privacy Policy, Cookie Policy, Termini di utilizzo, Disclaimer e configurazione di una CMP conforme alle Linee Guida del Garante Privacy qualora vengano aggiunti strumenti analitici o cookie non tecnici.
