import { ExternalLink } from 'lucide-react';
import { Link } from '../lib/router';
import { getCategoryBySlug } from '../data/categories';
import { getOccasionBySlug } from '../data/occasions';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildAmazonAffiliateUrl } from '../lib/amazonAffiliate';
import type { Product } from '../types/catalog';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  ctaLabel?: string;
}

export function ProductCard({ product, ctaLabel = 'Verifica su Amazon.it' }: ProductCardProps) {
  const category = getCategoryBySlug(product.category);
  const primaryOccasion = product.occasions[0] ? getOccasionBySlug(product.occasions[0]) : undefined;

  const affiliate = buildAmazonAffiliateUrl({
    asin: product.asin,
    amazonUrl: product.amazonUrl,
    searchQuery: product.exampleSearchQuery ?? product.title,
    isExample: product.isExample,
  });

  return (
    <article className="group flex h-full flex-col border border-[#dedbd2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b08d3c]/70 hover:shadow-[0_12px_28px_-18px_rgba(23,23,23,0.22)]">
      <Link to={`/prodotto/${product.slug}`} className="block border-b border-[#dedbd2]/75">
        <ResilientImage
          src={product.imageUrl}
          alt={product.imageAlt}
          aspectClassName="aspect-[4/3]"
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Clean unboxed metadata (zero pill badges) */}
        <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5c5952]">
          <span>{category?.shortName ?? product.category}</span>
          {product.giftIdea && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#7a5e21] font-medium">Idea regalo</span>
            </>
          )}
          {product.isExample && (
            <>
              <span aria-hidden="true">·</span>
              <span>Scheda di esempio</span>
            </>
          )}
        </div>

        <h3 className="font-editorial text-xl font-semibold leading-snug text-[#171717]">
          <Link
            to={`/prodotto/${product.slug}`}
            className="transition-colors hover:text-[#7a5e21]"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#292929]">
          {product.shortDescription}
        </p>

        <dl className="mt-4 space-y-1.5 border-t border-[#dedbd2]/70 pt-3.5 text-xs text-[#5c5952]">
          {product.material && (
            <div className="flex justify-between gap-3">
              <dt className="text-[#5c5952]">Materiale</dt>
              <dd className="text-right font-medium text-[#171717]">{product.material}</dd>
            </div>
          )}
          {primaryOccasion && (
            <div className="flex justify-between gap-3">
              <dt className="text-[#5c5952]">Occasione</dt>
              <dd className="text-right font-medium text-[#171717]">{primaryOccasion.shortName}</dd>
            </div>
          )}
          {product.recipient && product.recipient.length > 0 && (
            <div className="flex justify-between gap-3">
              <dt className="text-[#5c5952]">Destinatario</dt>
              <dd className="text-right font-medium text-[#171717]">
                {product.recipient.slice(0, 2).join(', ')}
              </dd>
            </div>
          )}
        </dl>

        <p className="mt-3.5 text-xs leading-relaxed text-[#5c5952]">
          {SITE_CONFIG.disclosures.priceAndAvailabilityNotice}
        </p>

        <div className="mt-5 flex flex-col gap-2.5 pt-2 sm:mt-auto sm:pt-5">
          <a
            href={affiliate.url}
            target="_blank"
            rel={affiliate.rel}
            data-link-type={affiliate.linkType}
            aria-label={`${ctaLabel}: ${product.title} (apre Amazon.it in una nuova scheda)`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#171717] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#292929] whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#b08d3c]" aria-hidden="true" />
          </a>

          <Link
            to={`/prodotto/${product.slug}`}
            className="inline-flex min-h-[40px] w-full items-center justify-center rounded-sm border border-[#dedbd2] bg-transparent px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:border-[#b08d3c] hover:text-[#7a5e21] whitespace-nowrap"
          >
            Consulta i dettagli
          </Link>
        </div>
      </div>
    </article>
  );
}
