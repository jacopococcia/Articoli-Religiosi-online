import { useEffect, useMemo, useState } from 'react';
import { Link } from '../lib/router';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { GUIDES } from '../data/guides';
import { PRODUCTS } from '../data/products';
import { EMPTY_FILTERS, extractFilterFacets, filterProducts, type ProductFilterState } from '../lib/filters';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FilterPanel } from '../components/FilterPanel';
import { ProductGrid } from '../components/ProductGrid';
import { FaqAccordion } from '../components/FaqAccordion';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { AtelierFrameCorners, CategoryIcon } from '../components/SacredIcons';

interface CategoryDetailPageProps {
  slug: string;
}

export function CategoryDetailPage({ slug }: CategoryDetailPageProps) {
  const category = getCategoryBySlug(slug);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [filters, setFilters] = useState<ProductFilterState>({
    ...EMPTY_FILTERS,
    category: slug,
  });

  useEffect(() => {
    setSelectedSubcategory('');
    setFilters({ ...EMPTY_FILTERS, category: slug });
  }, [slug]);

  const categoryProducts = useMemo(() => {
    if (slug === 'regali-occasioni-religiose') {
      return PRODUCTS.filter((p) => p.giftIdea);
    }
    return PRODUCTS.filter((p) => p.category === slug);
  }, [slug]);

  const facets = useMemo(() => extractFilterFacets(categoryProducts), [categoryProducts]);

  const visibleProducts = useMemo(() => {
    const base = filterProducts(categoryProducts, {
      ...filters,
      category: '',
    });
    if (!selectedSubcategory) return base;
    const subLower = selectedSubcategory.toLowerCase();
    return base.filter(
      (p) =>
        p.subcategory.toLowerCase() === subLower ||
        p.title.toLowerCase().includes(subLower) ||
        p.shortDescription.toLowerCase().includes(subLower)
    );
  }, [categoryProducts, filters, selectedSubcategory]);

  useEffect(() => {
    if (!category) return;
    applyPageSeo({
      title: category.metaTitle,
      description: category.metaDescription,
      path: `/categorie/${category.slug}`,
      pageType: 'CollectionPage',
      imageUrl: category.imageUrl,
      imageAlt: category.imageAlt,
      speakableSelectors: ['h1', '[data-speakable="true"]'],
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Categorie', href: '/categorie' },
        { label: category.name },
      ],
      faqs: category.faqs,
      itemList: visibleProducts.map((p) => ({
        name: p.title,
        url: `/prodotto/${p.slug}`,
      })),
    });
  }, [category, visibleProducts]);

  if (!category) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="font-editorial text-4xl text-[#171717]">Categoria non trovata</h1>
        <p className="mt-3 text-sm text-[#5c5952]">
          La categoria richiesta non è presente nel catalogo.
        </p>
        <Link
          to="/categorie"
          className="mt-6 inline-block rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white"
        >
          Torna alle categorie
        </Link>
      </div>
    );
  }

  const relatedCategories = CATEGORIES.filter((c) => category.relatedCategories.includes(c.slug));
  const relatedGuides = GUIDES.filter((g) => category.relatedGuides.includes(g.slug));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Categorie', href: '/categorie' },
          { label: category.name },
        ]}
      />

      <header className="max-w-3xl">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#dedbd2] bg-white text-[#171717]">
            <CategoryIcon slug={category.slug} className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#7a5e21]">Categoria del catalogo</p>
            <h1 className="mt-1 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
              {category.name}
            </h1>
          </div>
        </div>
        <div className="mt-5 space-y-3 text-base leading-relaxed text-[#292929]">
          {category.editorialIntro.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <aside
          aria-label="Sintesi della categoria"
          className="relative mt-6 border border-[#dedbd2] bg-[#f1ede4] p-5"
        >
          <AtelierFrameCorners />
          <p className="text-xs font-medium text-[#7a5e21]">In sintesi</p>
          <p data-speakable="true" className="mt-1.5 text-sm leading-relaxed text-[#292929]">
            {category.description} Principali tipologie trattate: {category.subcategories.slice(0, 4).join(', ').toLowerCase()}. Prezzi, misure esatte e disponibilità si verificano direttamente sulle schede Amazon.it.
          </p>
        </aside>
      </header>

      {/* Interactive Subcategory Selector */}
      <section aria-label="Sottocategorie" className="mt-8 border-y border-[#dedbd2] py-5">
        <p className="mb-3 text-xs font-medium text-[#5c5952]">
          Sottocategorie in questa sezione
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSubcategory('')}
            className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              selectedSubcategory === ''
                ? 'border-[#171717] bg-[#171717] text-white'
                : 'border-[#dedbd2] bg-white text-[#292929] hover:border-[#b08d3c]'
            }`}
          >
            Tutte ({categoryProducts.length})
          </button>
          {category.subcategories.map((sub) => {
            const active = selectedSubcategory === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubcategory(active ? '' : sub)}
                className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#171717] bg-[#171717] text-white'
                    : 'border-[#dedbd2] bg-white text-[#292929] hover:border-[#b08d3c]'
                }`}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-8">
        <FilterPanel
          filters={filters}
          facets={facets}
          onChange={setFilters}
          hideCategoryFilter
          totalCount={visibleProducts.length}
        />

        <ProductGrid
          products={visibleProducts}
          emptyTitle="Nessuna scheda dimostrativa corrisponde a questo filtro"
          emptyDescription="Alcune sottocategorie verranno popolate ulteriormente con l’integrazione del catalogo reale. Puoi azzerare i filtri per vedere tutti gli esempi della categoria."
          onResetFilters={() => {
            setSelectedSubcategory('');
            setFilters({ ...EMPTY_FILTERS, category: slug });
          }}
        />
      </div>

      {/* Buying Advice */}
      <section className="relative mt-14 border border-[#dedbd2] bg-white p-6 sm:p-8">
        <AtelierFrameCorners />
        <h2 className="font-editorial text-2xl font-medium text-[#171717] sm:text-3xl">
          Consigli pratici per scegliere in questa categoria
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#292929]">
          {category.buyingAdvice.map((tip, i) => (
            <li key={i} className="flex gap-3">
              <span className="font-editorial text-base font-semibold text-[#7a5e21] tabular-nums">
                0{i + 1}.
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12">
        <FaqAccordion title={`Domande frequenti su ${category.shortName.toLowerCase()}`} items={category.faqs} />
      </div>

      {/* Related Internal Links */}
      <section className="mt-12 grid grid-cols-1 gap-8 border-t border-[#dedbd2] pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Categorie correlate
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {relatedCategories.map((rel) => (
              <li key={rel.slug}>
                <Link
                  to={`/categorie/${rel.slug}`}
                  className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21] hover:decoration-[#b08d3c]"
                >
                  {rel.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Guide editoriali consigliate
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {relatedGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  to={`/guide/${guide.slug}`}
                  className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21] hover:decoration-[#b08d3c]"
                >
                  {guide.title}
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
