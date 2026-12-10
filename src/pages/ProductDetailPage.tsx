import { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import { Link } from '../lib/router';
import { getCategoryBySlug } from '../data/categories';
import { getOccasionBySlug } from '../data/occasions';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildAmazonAffiliateUrl } from '../lib/amazonAffiliate';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { ProductGrid } from '../components/ProductGrid';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const product = getProductBySlug(slug);
  const category = product ? getCategoryBySlug(product.category) : undefined;

  useEffect(() => {
    if (!product) return;
    // Note: Intentionally omit incomplete Schema.org Product rich snippet without real-time price/availability
    applyPageSeo({
      title: `${product.title} — Scheda orientativa | ${SITE_CONFIG.siteName}`,
      description: `${product.shortDescription} Consulta la scheda su Amazon.it per verificare prezzo, disponibilità e dettagli aggiornati.`,
      path: `/prodotto/${product.slug}`,
      pageType: 'ItemPage',
      imageUrl: product.imageUrl,
      imageAlt: product.imageAlt,
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Categorie', href: '/categorie' },
        ...(category ? [{ label: category.name, href: `/categorie/${category.slug}` }] : []),
        { label: product.title },
      ],
    });
  }, [product, category]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="font-editorial text-4xl text-[#171717]">Scheda prodotto non trovata</h1>
        <p className="mt-3 text-sm text-[#5c5952]">
          L’articolo richiesto non è presente nel catalogo dimostrativo.
        </p>
        <Link
          to="/ricerca"
          className="mt-6 inline-block rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white"
        >
          Esplora il catalogo
        </Link>
      </div>
    );
  }

  const affiliate = buildAmazonAffiliateUrl({
    asin: product.asin,
    amazonUrl: product.amazonUrl,
    searchQuery: product.exampleSearchQuery ?? product.title,
    isExample: product.isExample,
  });

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.occasions.some((o) => product.occasions.includes(o)))
  ).slice(0, 3);

  const occasionObjects = product.occasions
    .map((oSlug) => getOccasionBySlug(oSlug))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Categorie', href: '/categorie' },
          ...(category ? [{ label: category.name, href: `/categorie/${category.slug}` }] : []),
          { label: product.title },
        ]}
      />

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left: Framed Gallery Visual */}
        <div className="lg:col-span-6">
          <div className="border border-[#dedbd2] bg-white p-3">
            <ResilientImage
              src={product.imageUrl}
              alt={product.imageAlt}
              aspectClassName="aspect-[4/3]"
              priority
            />
          </div>
          {product.isExample && (
            <p className="mt-2.5 text-xs text-[#5c5952]">
              Immagine editoriale dimostrativa. Le fotografie effettive dell’articolo si consultano direttamente sulla scheda Amazon.it.
            </p>
          )}
        </div>

        {/* Right: Contiguous Product Information & Amazon Action */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5952]">
            {category && (
              <Link to={`/categorie/${category.slug}`} className="text-[#7a5e21] hover:underline">
                {category.name}
              </Link>
            )}
            <span aria-hidden="true">·</span>
            <span>{product.subcategory}</span>
            {product.isExample && (
              <>
                <span aria-hidden="true">·</span>
                <span>Scheda dimostrativa</span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-editorial text-3xl font-medium leading-tight text-[#171717] sm:text-4xl">
            {product.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#292929]">
            {product.shortDescription}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#5c5952]">
            {product.editorialNotes}
          </p>

          {/* Structured Definition List */}
          <dl className="mt-6 divide-y divide-[#dedbd2] border-y border-[#dedbd2] text-sm">
            {product.material && (
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-[#5c5952]">Materiale indicativo</dt>
                <dd className="font-medium text-[#171717] sm:text-right">{product.material}</dd>
              </div>
            )}
            {product.dimensions && (
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-[#5c5952]">Dimensioni</dt>
                <dd className="text-[#292929] sm:text-right">{product.dimensions}</dd>
              </div>
            )}
            {product.recipient && product.recipient.length > 0 && (
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-[#5c5952]">Destinatario consigliato</dt>
                <dd className="font-medium text-[#171717] sm:text-right">
                  {product.recipient.join(', ')}
                </dd>
              </div>
            )}
            {occasionObjects.length > 0 && (
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-[#5c5952]">Occasioni indicate</dt>
                <dd className="sm:text-right">
                  {occasionObjects.map((occ, idx) => (
                    <span key={occ.slug}>
                      {idx > 0 && ', '}
                      <Link
                        to={`/occasioni/${occ.slug}`}
                        className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
                      >
                        {occ.shortName}
                      </Link>
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          {product.highlights.length > 0 && (
            <div className="mt-6">
              <h2 className="font-editorial text-xl font-medium text-[#171717]">
                Punti principali da valutare
              </h2>
              <ul className="mt-2.5 space-y-2 text-sm text-[#292929]">
                {product.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="text-[#b08d3c]" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Neutral Amazon Verification Box */}
          <div className="mt-7 border border-[#dedbd2] bg-white p-5">
            <p className="text-sm font-medium text-[#171717]">
              Prezzo, disponibilità e recensioni reali
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5c5952]">
              {SITE_CONFIG.disclosures.priceAndAvailabilityNotice}
            </p>

            <a
              href={affiliate.url}
              target="_blank"
              rel={affiliate.rel}
              data-link-type={affiliate.linkType}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#171717] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#292929]"
            >
              <span>Vedi il prodotto su Amazon.it</span>
              <ExternalLink className="h-4 w-4 text-[#b08d3c]" aria-hidden="true" />
            </a>

            <p className="mt-3 text-xs leading-relaxed text-[#5c5952]">
              Link esterno affiliato verso <span className="font-medium text-[#292929]">www.amazon.it</span> (codice associato {affiliate.tag}). {SITE_CONFIG.disclosures.amazonMandatory}
            </p>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#dedbd2] pt-12">
          <h2 className="font-editorial text-3xl font-medium text-[#171717]">
            Altri articoli che potrebbero interessarti
          </h2>
          <div className="mt-6">
            <ProductGrid products={relatedProducts} />
          </div>
        </section>
      )}

      <div className="mt-12">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
