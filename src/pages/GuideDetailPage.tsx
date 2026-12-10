import { useEffect } from 'react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { getGuideBySlug, GUIDES } from '../data/guides';
import { OCCASIONS } from '../data/occasions';
import { PRODUCTS } from '../data/products';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { ProductGrid } from '../components/ProductGrid';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

interface GuideDetailPageProps {
  slug: string;
}

export function GuideDetailPage({ slug }: GuideDetailPageProps) {
  const guide = getGuideBySlug(slug);

  useEffect(() => {
    if (!guide) return;
    const textChunks = [
      guide.title,
      guide.excerpt,
      ...guide.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ];
    const wordCount = textChunks
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

    applyPageSeo({
      title: guide.metaTitle,
      description: guide.metaDescription,
      path: `/guide/${guide.slug}`,
      pageType: 'WebPage',
      ogType: 'article',
      imageUrl: guide.imageUrl,
      imageAlt: guide.imageAlt,
      dateModified: guide.updatedDate,
      speakableSelectors: ['h1', '[data-speakable="true"]'],
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Guide alla scelta', href: '/guide' },
        { label: guide.title },
      ],
      article: {
        headline: guide.title,
        datePublished: guide.publishedDate,
        dateModified: guide.updatedDate,
        description: guide.metaDescription,
        section: guide.topicLabel,
        wordCount,
        imageUrl: guide.imageUrl,
      },
    });
  }, [guide]);

  if (!guide) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 py-16 text-center">
        <h1 className="font-editorial text-4xl text-[#171717]">Guida non trovata</h1>
        <Link
          to="/guide"
          className="mt-6 inline-block rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white"
        >
          Torna alle guide
        </Link>
      </div>
    );
  }

  const relatedCategories = CATEGORIES.filter((c) => guide.relatedCategories.includes(c.slug));
  const relatedOccasions = OCCASIONS.filter((o) => guide.relatedOccasions.includes(o.slug));
  const relatedProducts = PRODUCTS.filter((p) => guide.relatedProductSlugs.includes(p.slug));
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Guide alla scelta', href: '/guide' },
          { label: guide.title },
        ]}
      />

      <article className="mx-auto max-w-3xl">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5952]">
            <span className="font-medium text-[#7a5e21]">{guide.topicLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{guide.readingMinutes} min di lettura</span>
            <span aria-hidden="true">·</span>
            <span>Aggiornato il {guide.updatedDate}</span>
          </div>

          <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#171717] sm:text-5xl">
            {guide.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#292929]">{guide.excerpt}</p>
        </header>

        <figure className="mt-8 border border-[#dedbd2] bg-white p-2.5">
          <ResilientImage
            src={guide.imageUrl}
            alt={guide.imageAlt}
            aspectClassName="aspect-[16/10]"
            priority
          />
          <figcaption className="px-2 pt-2.5 text-xs italic text-[#5c5952]">
            {guide.imageAlt}
          </figcaption>
        </figure>

        {/* AEO Answer-First Summary */}
        <aside
          aria-label="In sintesi"
          className="mt-8 border border-[#dedbd2] bg-[#f1ede4] p-5 sm:p-6"
        >
          <p className="text-xs font-medium text-[#7a5e21]">In sintesi</p>
          <p data-speakable="true" className="mt-1.5 text-sm leading-relaxed text-[#292929]">
            {guide.excerpt}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5c5952]">
            {guide.sections.map((section, idx) => (
              <li key={section.heading}>
                {idx + 1}. {section.heading}
              </li>
            ))}
          </ul>
        </aside>

        {/* Pure Editorial Body (distinct from sponsored product cards below) */}
        <div className="mt-10 space-y-9">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-2xl font-medium text-[#171717] sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-[1.78] text-[#292929]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5 border-y border-[#dedbd2] bg-white px-5 py-4 text-sm leading-relaxed text-[#292929]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2.5">
                      <span className="text-[#b08d3c]" aria-hidden="true">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Internal Links */}
        <aside className="mt-12 border-t border-[#dedbd2] pt-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-editorial text-xl font-medium text-[#171717]">
                Categorie approfondite
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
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
              <h2 className="font-editorial text-xl font-medium text-[#171717]">
                Occasioni collegate
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {relatedOccasions.map((occ) => (
                  <li key={occ.slug}>
                    <Link
                      to={`/occasioni/${occ.slug}`}
                      className="font-medium text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
                    >
                      Regali per {occ.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </article>

      {/* Clearly Separated Affiliate Product Section */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="guide-related-products"
          className="mt-16 border-t border-[#dedbd2] pt-12"
        >
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-medium text-[#7a5e21]">
              Selezione collegata · Link affiliati Amazon.it
            </p>
            <h2
              id="guide-related-products"
              className="mt-1 font-editorial text-3xl font-medium text-[#171717]"
            >
              Esempi di articoli pertinenti a questa guida
            </h2>
            <p className="mt-2 text-sm text-[#5c5952]">
              I collegamenti seguenti rimandano ad Amazon.it con codice affiliato e sono distinti dal contenuto editoriale sopra riportato.
            </p>
          </div>
          <ProductGrid products={relatedProducts} />
        </section>
      )}

      {/* Other Guides */}
      <section className="mt-14 border-t border-[#dedbd2] pt-10">
        <h2 className="font-editorial text-2xl font-medium text-[#171717]">
          Altre guide alla scelta
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {otherGuides.map((other) => (
            <Link
              key={other.slug}
              to={`/guide/${other.slug}`}
              className="border border-[#dedbd2] bg-white p-5 transition-colors hover:border-[#b08d3c]"
            >
              <p className="text-xs text-[#5c5952]">{other.topicLabel}</p>
              <h3 className="mt-1.5 font-editorial text-xl font-medium text-[#171717] hover:text-[#7a5e21]">
                {other.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
