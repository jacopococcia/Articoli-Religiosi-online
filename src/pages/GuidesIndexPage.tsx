import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { GUIDES } from '../data/guides';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

export function GuidesIndexPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Guide alla scelta di oggetti sacri e regali religiosi | ${SITE_CONFIG.siteName}`,
      description:
        'Articoli editoriali e guide pratiche per scegliere rosari, crocifissi, medagliette, immagini sacre e regali per battesimo, comunione e cresima.',
      path: '/guide',
      pageType: 'CollectionPage',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Guide' }],
      itemList: GUIDES.map((g) => ({
        name: g.title,
        url: `/guide/${g.slug}`,
      })),
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Guide alla scelta' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Area editoriale</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          Guide alla scelta
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#292929]">
          Approfondimenti redatti con tono informativo e rispettoso per distinguere materiali, simboli, dimensioni e usi degli articoli religiosi prima di orientarsi su Amazon.it.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide) => (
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
              <h2 className="mt-2 font-editorial text-2xl font-medium leading-snug text-[#171717]">
                <Link
                  to={`/guide/${guide.slug}`}
                  className="transition-colors hover:text-[#7a5e21]"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#292929]">{guide.excerpt}</p>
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

      <div className="mt-14">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
