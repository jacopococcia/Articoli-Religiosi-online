import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import type { Product } from '../types/catalog';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  ctaLabel?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  suggestedTerms?: string[];
  onResetFilters?: () => void;
  onSelectSuggestion?: (term: string) => void;
}

export function ProductGrid({
  products,
  ctaLabel,
  emptyTitle = 'Nessun articolo trovato con i criteri selezionati',
  emptyDescription = 'Prova a rimuovere uno dei filtri attivi oppure esplora una delle categorie principali.',
  suggestedTerms = [],
  onResetFilters,
  onSelectSuggestion,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-[#dedbd2] bg-white px-6 py-12 text-center sm:px-10">
        <h3 className="break-words [overflow-wrap:anywhere] font-editorial text-2xl font-medium text-[#171717]">{emptyTitle}</h3>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#5c5952]">
          {emptyDescription}
        </p>

        {suggestedTerms.length > 0 && onSelectSuggestion && (
          <div className="mt-5">
            <p className="text-xs text-[#5c5952]">Forse cercavi:</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {suggestedTerms.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => onSelectSuggestion(term)}
                  className="min-h-[40px] rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-4 py-1.5 text-sm font-medium text-[#171717] transition-colors hover:border-[#b08d3c] hover:text-[#7a5e21]"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {onResetFilters && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onResetFilters}
              className="min-h-[44px] rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#292929]"
            >
              Ripristina tutti i filtri
            </button>
          </div>
        )}

        <div className="mt-8 border-t border-[#dedbd2] pt-6">
          <p className="mb-3 text-xs font-medium text-[#5c5952]">Esplora le categorie principali</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                to={`/categorie/${cat.slug}`}
                className="text-[#292929] underline decoration-[#dedbd2] underline-offset-4 transition-colors hover:text-[#7a5e21] hover:decoration-[#b08d3c]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="product-grid"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} ctaLabel={ctaLabel} />
      ))}
    </div>
  );
}
