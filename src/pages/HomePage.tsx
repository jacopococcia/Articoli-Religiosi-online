import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { getHomeOccasions, OCCASIONS } from '../data/occasions';
import { getFeaturedProducts } from '../data/products';
import { getFeaturedGuides } from '../data/guides';
import { MEDIA_ASSETS } from '../data/media';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { ResilientImage } from '../components/ResilientImage';
import { ProductGrid } from '../components/ProductGrid';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactForm } from '../components/ContactForm';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import type { FaqItem } from '../types/catalog';

const HOME_FAQS: FaqItem[] = [
  {
    question: 'Come scegliere un oggetto sacro da regalare per un sacramento?',
    answer:
      'Conviene partire dall’età del destinatario e dall’uso concreto del dono: per il battesimo sono indicati una medaglietta dell’Angelo Custode o una croce da cameretta; per Prima Comunione e Cresima funzionano bene un rosario in legno d’ulivo o argento, una collana con croce sobria o una custodia per il Vangelo; per il matrimonio un crocifisso da parete o un’icona della Sacra Famiglia.',
  },
  {
    question: 'Perché su Articoli Sacri online non vengono mostrati prezzi statici?',
    answer:
      'I prezzi, le spese di spedizione e la disponibilità degli articoli su Amazon.it cambiano di frequente. Per correttezza ed evitare informazioni non aggiornate, rimandiamo sempre alla scheda ufficiale su Amazon.it dove verificare importo, venditore e condizioni attuali prima dell’acquisto.',
  },
  {
    question: 'Le schede prodotto presenti sul sito rappresentano articoli in vendita diretta?',
    answer:
      'No. Il sito è una guida editoriale e un aggregatore informativo indipendente: le schede attualmente esposte sono esempi dimostrativi pensati per orientare su materiali, formati e ricorrenze, con accesso diretto alla ricerca e alle schede su Amazon.it.',
  },
];

export function HomePage() {
  const homeOccasions = getHomeOccasions();
  const featuredProducts = getFeaturedProducts();
  const featuredGuides = getFeaturedGuides();

  useEffect(() => {
    applyPageSeo({
      title: `${SITE_CONFIG.siteName} — Oggetti sacri e idee regalo religiose su Amazon.it`,
      description:
        'Una selezione italiana di oggetti sacri, rosari, crocifissi, medagliette e idee regalo per battesimo, comunione, cresima e ricorrenze su Amazon.it.',
      path: '/',
      pageType: 'WebPage',
      imageUrl: MEDIA_ASSETS.heroAtelier,
      imageAlt:
        'Rosario in legno di ulivo, croce in bronzo e libro di preghiera su pietra di travertino alla luce naturale del mattino',
      speakableSelectors: ['h1', '[data-speakable="true"]'],
      faqs: HOME_FAQS,
      itemList: featuredProducts.map((p) => ({
        name: p.title,
        url: `/prodotto/${p.slug}`,
      })),
    });
  }, [featuredProducts]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
      {/* 1. Calm Architectural Hero */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-[#7a5e21]">
              Guida editoriale · Articoli religiosi su Amazon.it
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-medium leading-[1.12] tracking-tight text-[#171717] sm:text-5xl lg:text-[3.35rem]">
              Oggetti sacri e idee regalo per ogni occasione
            </h1>
            <p
              data-speakable="true"
              className="mt-5 max-w-xl text-base leading-relaxed text-[#292929] sm:text-[1.0625rem]"
            >
              Una selezione di articoli religiosi disponibili su Amazon.it, organizzata per tipo di prodotto e ricorrenza per accompagnare la scelta con ordine, sobrietà e trasparenza.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#categorie-principali"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#171717] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#292929] whitespace-nowrap"
              >
                <span>Esplora le categorie</span>
                <ArrowRight className="h-4 w-4 text-[#b08d3c]" aria-hidden="true" />
              </a>
              <Link
                to="/occasioni"
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#dedbd2] bg-white px-5 py-3 text-sm font-medium text-[#171717] transition-colors hover:border-[#b08d3c] hover:text-[#7a5e21] whitespace-nowrap"
              >
                Confronta le idee regalo
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#5c5952]">
              {SITE_CONFIG.disclosures.amazonMandatory} Le schede presenti sono esempi dimostrativi; prezzi e disponibilità si verificano su Amazon.it.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full border border-[#dedbd2] bg-white p-2 sm:p-2.5">
              <ResilientImage
                src={MEDIA_ASSETS.heroAtelier}
                alt="Rosario in legno di ulivo, croce in bronzo e libro di preghiera su pietra di travertino alla luce naturale del mattino"
                aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categorie Principali */}
      <section
        id="categorie-principali"
        aria-labelledby="home-categories-heading"
        className="border-t border-[#dedbd2] py-14 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a5e21]">Catalogo ordinato</p>
            <h2
              id="home-categories-heading"
              className="mt-1.5 font-editorial text-3xl font-medium text-[#171717] sm:text-4xl"
            >
              Esplora per categoria
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5c5952]">
              Otto percorsi tematici pensati per orientarsi tra materiali, formati e destinazioni d’uso prima di consultare la scheda su Amazon.it.
            </p>
          </div>
          <Link
            to="/categorie"
            className="text-sm font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
          >
            Vedi tutte le categorie
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => (
            <Link
              key={category.slug}
              to={`/categorie/${category.slug}`}
              className="group flex flex-col justify-between border border-[#dedbd2] bg-white p-5 transition-colors hover:border-[#b08d3c]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#5c5952]">
                  <span className="tabular-nums">0{index + 1}</span>
                  <span>{category.subcategories.length} sottocategorie</span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-medium leading-snug text-[#171717] transition-colors group-hover:text-[#7a5e21]">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5952]">
                  {category.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] group-hover:text-[#7a5e21]">
                <span>Esplora la categoria</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#b08d3c]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Scegli per Occasione */}
      <section
        aria-labelledby="home-occasions-heading"
        className="border-t border-[#dedbd2] py-14 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a5e21]">Ricorrenze e sacramenti</p>
            <h2
              id="home-occasions-heading"
              className="mt-1.5 font-editorial text-3xl font-medium text-[#171717] sm:text-4xl"
            >
              Scegli per occasione
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5c5952]">
              Pagine dedicate alle principali celebrazioni familiari e liturgiche con consigli pratici e selezioni mirate.
            </p>
          </div>
          <Link
            to="/occasioni"
            className="text-sm font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
          >
            Tutte le {OCCASIONS.length} occasioni
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px border border-[#dedbd2] bg-[#dedbd2] sm:grid-cols-2 lg:grid-cols-3">
          {homeOccasions.map((occasion) => (
            <Link
              key={occasion.slug}
              to={`/occasioni/${occasion.slug}`}
              className="group flex flex-col justify-between bg-[#f8f6f0] p-6 transition-colors hover:bg-white"
            >
              <div>
                <h3 className="font-editorial text-2xl font-medium text-[#171717] transition-colors group-hover:text-[#7a5e21]">
                  {occasion.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5952]">
                  {occasion.summary}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#7a5e21]">
                <span>Scopri la selezione</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Prodotti in Evidenza */}
      <section
        aria-labelledby="home-featured-heading"
        className="border-t border-[#dedbd2] py-14 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a5e21]">Selezione dimostrativa</p>
            <h2
              id="home-featured-heading"
              className="mt-1.5 font-editorial text-3xl font-medium text-[#171717] sm:text-4xl"
            >
              Articoli in evidenza
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5c5952]">
              Esempi rappresentativi delle categorie principali. Non indichiamo prezzi statici: cliccando sul pulsante puoi verificare dettagli e condizioni aggiornate su Amazon.it.
            </p>
          </div>
          <Link
            to="/ricerca"
            className="text-sm font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
          >
            Esplora tutto il catalogo
          </Link>
        </div>

        <div className="mt-8">
          <ProductGrid products={featuredProducts} ctaLabel="Vedi su Amazon.it" />
        </div>
      </section>

      {/* 5. Sezione Editoriale — Guide alla scelta */}
      <section
        aria-labelledby="home-guides-heading"
        className="border-t border-[#dedbd2] py-14 sm:py-16"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7a5e21]">Approfondimenti editoriali</p>
            <h2
              id="home-guides-heading"
              className="mt-1.5 font-editorial text-3xl font-medium text-[#171717] sm:text-4xl"
            >
              Guide alla scelta
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5c5952]">
              Articoli informativi per distinguere materiali, simboli e dimensioni prima di scegliere un articolo religioso o un dono sacramentale.
            </p>
          </div>
          <Link
            to="/guide"
            className="text-sm font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717] whitespace-nowrap shrink-0"
          >
            Tutte le 10 guide
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="group flex flex-col border border-[#dedbd2] bg-white"
            >
              <Link to={`/guide/${guide.slug}`} className="block">
                <ResilientImage
                  src={guide.imageUrl}
                  alt={guide.imageAlt}
                  aspectClassName="aspect-[16/10]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#5c5952]">
                  <span>{guide.topicLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{guide.readingMinutes} min di lettura</span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-medium leading-snug text-[#171717]">
                  <Link
                    to={`/guide/${guide.slug}`}
                    className="transition-colors hover:text-[#7a5e21]"
                  >
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#292929]">
                  {guide.excerpt}
                </p>
                <div className="mt-5 pt-2 sm:mt-auto">
                  <Link
                    to={`/guide/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a5e21] hover:text-[#171717]"
                  >
                    <span>Leggi la guida</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Domande frequenti AEO */}
      <div className="border-t border-[#dedbd2] py-14 sm:py-16">
        <FaqAccordion
          title="Domande frequenti su Articoli Sacri online"
          items={HOME_FAQS}
        />
      </div>

      {/* 7. Contatto diretto */}
      <section aria-label="Modulo di contatto" className="border-t border-[#dedbd2] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <ContactForm compact />
        </div>
      </section>

      {/* 8. Trasparenza */}
      <div className="border-t border-[#dedbd2] pt-12">
        <AffiliateDisclosure />
      </div>
    </div>
  );
}
