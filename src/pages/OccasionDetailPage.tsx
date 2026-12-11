import { useEffect, useMemo, useState } from 'react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { GUIDES } from '../data/guides';
import { getOccasionBySlug, OCCASIONS } from '../data/occasions';
import { PRODUCTS } from '../data/products';
import { EMPTY_FILTERS, extractFilterFacets, filterProducts, type ProductFilterState } from '../lib/filters';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FilterPanel } from '../components/FilterPanel';
import { ProductGrid } from '../components/ProductGrid';
import { FaqAccordion } from '../components/FaqAccordion';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AtelierFrameCorners, OccasionIcon } from '../components/SacredIcons';

interface OccasionDetailPageProps {
  slug: string;
}

export function OccasionDetailPage({ slug }: OccasionDetailPageProps) {
  const occasion = getOccasionBySlug(slug);
  const [filters, setFilters] = useState<ProductFilterState>({
    ...EMPTY_FILTERS,
    occasion: slug,
  });

  useEffect(() => {
    setFilters({ ...EMPTY_FILTERS, occasion: slug });
  }, [slug]);

  const occasionProducts = useMemo(
    () => PRODUCTS.filter((p) => p.occasions.includes(slug)),
    [slug]
  );

  const facets = useMemo(() => extractFilterFacets(occasionProducts), [occasionProducts]);

  const visibleProducts = useMemo(
    () => filterProducts(occasionProducts, { ...filters, occasion: '' }),
    [occasionProducts, filters]
  );

  useEffect(() => {
    if (!occasion) return;
    applyPageSeo({
      title: occasion.metaTitle,
      description: occasion.metaDescription,
      path: `/occasioni/${occasion.slug}`,
      pageType: 'CollectionPage',
      speakableSelectors: ['h1', '[data-speakable="true"]'],
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Occasioni religiose', href: '/occasioni' },
        { label: occasion.name },
      ],
      faqs: occasion.faqs,
      itemList: visibleProducts.map((p) => ({
        name: p.title,
        url: `/prodotto/${p.slug}`,
      })),
    });
  }, [occasion, visibleProducts]);

  if (!occasion) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="font-editorial text-4xl text-[#171717]">Occasione non trovata</h1>
        <p className="mt-3 text-sm text-[#5c5952]">
          La pagina dedicata a questa ricorrenza non è disponibile.
        </p>
        <Link
          to="/occasioni"
          className="mt-6 inline-block rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white"
        >
          Vedi tutte le occasioni
        </Link>
      </div>
    );
  }

  const relatedCategories = CATEGORIES.filter((c) => occasion.relatedCategories.includes(c.slug));
  const relatedGuides = GUIDES.filter((g) => occasion.relatedGuides.includes(g.slug));
  const otherOccasions = OCCASIONS.filter((o) => o.slug !== occasion.slug).slice(0, 5);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Occasioni religiose', href: '/occasioni' },
          { label: occasion.name },
        ]}
      />

      <header className="max-w-3xl">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#dedbd2] bg-white text-[#171717]">
            <OccasionIcon slug={occasion.slug} className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#7a5e21]">Guida all’occasione</p>
            <h1 className="mt-1 font-editorial text-4xl font-medium leading-tight text-[#171717] sm:text-5xl">
              {occasion.h1}
            </h1>
          </div>
        </div>
        <div className="mt-5 space-y-4 text-base leading-relaxed text-[#292929]">
          {occasion.introParagraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <aside
          aria-label="Sintesi della ricorrenza"
          className="relative mt-6 border border-[#dedbd2] bg-[#f1ede4] p-5"
        >
          <AtelierFrameCorners />
          <p className="text-xs font-medium text-[#7a5e21]">In sintesi · Cosa scegliere</p>
          <p data-speakable="true" className="mt-1.5 text-sm leading-relaxed text-[#292929]">
            {occasion.summary} {occasion.practicalTips[0]}
          </p>
        </aside>
      </header>

      <div className="mt-10">
        <FilterPanel
          filters={filters}
          facets={facets}
          onChange={setFilters}
          hideOccasionFilter
          totalCount={visibleProducts.length}
        />

        <ProductGrid
          products={visibleProducts}
          ctaLabel="Verifica su Amazon.it"
          onResetFilters={() => setFilters({ ...EMPTY_FILTERS, occasion: slug })}
        />
      </div>

      {/* Practical Selection Tips */}
      <section className="relative mt-14 border border-[#dedbd2] bg-white p-6 sm:p-8">
        <AtelierFrameCorners />
        <h2 className="font-editorial text-2xl font-medium text-[#171717] sm:text-3xl">
          Consigli pratici per la scelta
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#292929]">
          {occasion.practicalTips.map((tip, idx) => (
            <li key={idx} className="flex gap-3">
              <span className="font-editorial text-base font-semibold text-[#7a5e21] tabular-nums">
                0{idx + 1}.
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12">
        <FaqAccordion title={`Domande frequenti: ${occasion.name}`} items={occasion.faqs} />
      </div>

      {/* Related Categories, Guides & Other Occasions */}
      <section className="mt-12 grid grid-cols-1 gap-8 border-t border-[#dedbd2] pt-10 md:grid-cols-3">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Categorie correlate
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {relatedCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/categorie/${cat.slug}`}
                  className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Guide approfondite
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  to={`/guide/${guide.slug}`}
                  className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Altre ricorrenze
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {otherOccasions.map((other) => (
              <li key={other.slug}>
                <Link
                  to={`/occasioni/${other.slug}`}
                  className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
                >
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-12">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
