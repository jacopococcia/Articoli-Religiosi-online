import { useEffect, useMemo, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { OCCASIONS } from '../data/occasions';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { EMPTY_FILTERS, extractFilterFacets, type ProductFilterState } from '../lib/filters';
import { searchCatalog } from '../lib/search';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { ProductGrid } from '../components/ProductGrid';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

export function SearchPage() {
  const { search, navigate } = useRouter();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const query = (params.get('q') ?? '').trim().slice(0, 120);
  const [filters, setFilters] = useState<ProductFilterState>(EMPTY_FILTERS);

  const facets = useMemo(() => extractFilterFacets(PRODUCTS), []);

  const result = useMemo(
    () => searchCatalog(query, PRODUCTS, CATEGORIES, OCCASIONS, filters),
    [query, filters]
  );

  useEffect(() => {
    applyPageSeo({
      title: query
        ? `Ricerca "${query}" — Catalogo | ${SITE_CONFIG.siteName}`
        : `Catalogo e ricerca oggetti sacri | ${SITE_CONFIG.siteName}`,
      description:
        'Cerca tra rosari, croci, medagliette, icone, statue, candele e idee regalo religiose per occasione, materiale o destinatario.',
      path: '/ricerca',
      pageType: 'SearchResultsPage',
      noindex: true,
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Catalogo e ricerca' }],
    });
  }, [query]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Catalogo e ricerca' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Ricerca interna e filtri</p>
        <h1 className="mt-2 break-words [overflow-wrap:anywhere] font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          {query ? `Risultati per “${query}”` : 'Esplora il catalogo completo'}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5c5952]">
          Cerca per nome prodotto, categoria, occasione, santo o devozione, materiale o destinatario. La ricerca riconosce sinonimi italiani ed errori ortografici comuni.
        </p>

        <div className="mt-6 max-w-xl">
          <SearchBar initialQuery={query} id="catalog-search-input" />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5c5952]">
          <span>Ricerche frequenti:</span>
          {['rosario legno', 'battesimo', 'medaglia madonna', 'crocifisso parete', 'padrino'].map(
            (term) => (
              <button
                key={term}
                type="button"
                onClick={() => navigate(`/ricerca?q=${encodeURIComponent(term)}`)}
                className="text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
              >
                {term}
              </button>
            )
          )}
        </div>
      </header>

      {/* Matched Categories & Occasions when searching */}
      {query && (result.matchedCategories.length > 0 || result.matchedOccasions.length > 0) && (
        <section
          aria-label="Sezioni correlate alla ricerca"
          className="mt-8 border border-[#dedbd2] bg-white p-5"
        >
          <p className="text-xs font-medium text-[#5c5952]">Pagine pertinenti alla tua ricerca</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {result.matchedCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/categorie/${cat.slug}`}
                className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
              >
                Categoria: {cat.name}
              </Link>
            ))}
            {result.matchedOccasions.map((occ) => (
              <Link
                key={occ.slug}
                to={`/occasioni/${occ.slug}`}
                className="font-medium text-[#171717] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
              >
                Occasione: {occ.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8">
        <FilterPanel
          filters={filters}
          facets={facets}
          onChange={setFilters}
          totalCount={result.products.length}
        />

        <ProductGrid
          products={result.products}
          suggestedTerms={result.suggestedTerms}
          emptyTitle={
            query
              ? `Nessun articolo corrisponde a “${query}”`
              : 'Nessun articolo trovato con i filtri selezionati'
          }
          emptyDescription="Prova un termine più generale (come rosario, croce, medaglietta o battesimo), rimuovi i filtri attivi oppure esplora le categorie suggerite."
          onResetFilters={() => {
            setFilters(EMPTY_FILTERS);
            if (query) navigate('/ricerca');
          }}
          onSelectSuggestion={(term) => navigate(`/ricerca?q=${encodeURIComponent(term)}`)}
        />
      </div>

      <div className="mt-14">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
