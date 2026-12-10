import { CATEGORIES } from '../data/categories';
import { OCCASIONS } from '../data/occasions';
import {
  countActiveFilters,
  EMPTY_FILTERS,
  type FilterFacets,
  type ProductFilterState,
} from '../lib/filters';

interface FilterPanelProps {
  filters: ProductFilterState;
  facets: FilterFacets;
  onChange: (next: ProductFilterState) => void;
  hideCategoryFilter?: boolean;
  hideOccasionFilter?: boolean;
  totalCount: number;
}

export function FilterPanel({
  filters,
  facets,
  onChange,
  hideCategoryFilter = false,
  hideOccasionFilter = false,
  totalCount,
}: FilterPanelProps) {
  const effectiveForCount: ProductFilterState = {
    ...filters,
    category: hideCategoryFilter ? '' : filters.category,
    occasion: hideOccasionFilter ? '' : filters.occasion,
  };
  const activeCount = countActiveFilters(effectiveForCount);
  const gridColsClass =
    hideCategoryFilter || hideOccasionFilter
      ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5'
      : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3';

  const update = <K extends keyof ProductFilterState>(key: K, value: ProductFilterState[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <section
      aria-label="Filtri del catalogo"
      className="mb-8 border border-[#dedbd2] bg-white p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#dedbd2]/70 pb-3">
        <div className="flex items-center gap-3">
          <h2 className="font-editorial text-xl font-semibold text-[#171717]">
            Affina la selezione
          </h2>
          <span className="text-xs text-[#5c5952] tabular-nums">
            {totalCount} {totalCount === 1 ? 'articolo' : 'articoli'}
          </span>
        </div>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={() =>
              onChange({
                ...EMPTY_FILTERS,
                category: hideCategoryFilter ? filters.category : '',
                occasion: hideOccasionFilter ? filters.occasion : '',
              })
            }
            className="text-xs font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
          >
            Azzera filtri ({activeCount})
          </button>
        )}
      </div>

      <div className={gridColsClass}>
        {!hideCategoryFilter && (
          <div>
            <label htmlFor="filter-category" className="mb-1.5 block text-xs font-medium text-[#292929]">
              Categoria
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) => update('category', e.target.value)}
              className="h-11 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-base text-[#171717] sm:text-sm"
            >
              <option value="">Tutte le categorie</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {!hideOccasionFilter && (
          <div>
            <label htmlFor="filter-occasion" className="mb-1.5 block text-xs font-medium text-[#292929]">
              Occasione
            </label>
            <select
              id="filter-occasion"
              value={filters.occasion}
              onChange={(e) => update('occasion', e.target.value)}
              className="h-11 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-base text-[#171717] sm:text-sm"
            >
              <option value="">Tutte le occasioni</option>
              {OCCASIONS.map((occ) => (
                <option key={occ.slug} value={occ.slug}>
                  {occ.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="filter-recipient" className="mb-1.5 block text-xs font-medium text-[#292929]">
            Destinatario
          </label>
          <select
            id="filter-recipient"
            value={filters.recipient}
            onChange={(e) => update('recipient', e.target.value)}
            className="h-11 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-base text-[#171717] sm:text-sm"
          >
            <option value="">Tutti i destinatari</option>
            {facets.recipients.map((rec) => (
              <option key={rec} value={rec}>
                {rec}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-material" className="mb-1.5 block text-xs font-medium text-[#292929]">
            Materiale
          </label>
          <select
            id="filter-material"
            value={filters.material}
            onChange={(e) => update('material', e.target.value)}
            className="h-11 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-base text-[#171717] sm:text-sm"
          >
            <option value="">Tutti i materiali</option>
            {facets.materials.map((mat) => (
              <option key={mat} value={mat}>
                {mat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-style" className="mb-1.5 block text-xs font-medium text-[#292929]">
            Stile
          </label>
          <select
            id="filter-style"
            value={filters.style}
            onChange={(e) => update('style', e.target.value)}
            className="h-11 w-full rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-base text-[#171717] sm:text-sm"
          >
            <option value="">Tutti gli stili</option>
            {facets.styles.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end">
          <label className="flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 text-sm text-[#171717]">
            <input
              type="checkbox"
              checked={filters.onlyGiftIdeas}
              onChange={(e) => update('onlyGiftIdeas', e.target.checked)}
              className="h-4 w-4 accent-[#171717]"
            />
            <span>Solo idee regalo</span>
          </label>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#5c5952]">
        Prezzi e disponibilità non sono filtrabili in questa selezione perché vengono verificati direttamente su Amazon.it al momento della consultazione.
      </p>
    </section>
  );
}
