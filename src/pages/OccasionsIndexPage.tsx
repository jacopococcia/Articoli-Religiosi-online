import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { OCCASIONS } from '../data/occasions';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { EditorialOrnament, OccasionIcon } from '../components/SacredIcons';

export function OccasionsIndexPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Regali per occasioni religiose e sacramenti | ${SITE_CONFIG.siteName}`,
      description:
        'Idee regalo sobrie per battesimo, Prima Comunione, Cresima, matrimonio religioso, padrini, Natale, Pasqua, catechismo e pellegrinaggio su Amazon.it.',
      path: '/occasioni',
      pageType: 'CollectionPage',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Occasioni religiose' }],
      itemList: OCCASIONS.map((o) => ({
        name: o.h1,
        url: `/occasioni/${o.slug}`,
      })),
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Occasioni religiose' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Ricorrenze cristiane</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          Scegli per occasione religiosa
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#292929]">
          Ogni sacramento e ricorrenza familiare ha sensibilità ed esigenze diverse. Esplora le nostre 13 pagine dedicate per orientarti con misura tra materiali, simboli e destinatari.
        </p>
      </header>

      <EditorialOrnament className="mt-8" />

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {OCCASIONS.map((occasion) => (
          <Link
            key={occasion.slug}
            to={`/occasioni/${occasion.slug}`}
            className="group flex flex-col justify-between border border-[#dedbd2] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b08d3c] hover:shadow-[0_12px_28px_-18px_rgba(23,23,23,0.16)]"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#dedbd2] bg-[#f8f6f0] text-[#171717] transition-colors group-hover:border-[#b08d3c] group-hover:text-[#7a5e21]">
                  <OccasionIcon slug={occasion.slug} className="h-5 w-5" />
                </div>
                <h2 className="font-editorial text-2xl font-medium leading-snug text-[#171717] transition-colors group-hover:text-[#7a5e21]">
                  {occasion.name}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#292929]">
                {occasion.summary}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7a5e21] group-hover:text-[#171717]">
              <span>Scopri la selezione</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-14">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
