import { useEffect } from 'react';
import { LEGAL_PAGES } from '../data/legal';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';

interface LegalPageProps {
  slug: string;
}

export function LegalPage({ slug }: LegalPageProps) {
  const page = LEGAL_PAGES[slug];

  useEffect(() => {
    if (!page) return;
    applyPageSeo({
      title: page.metaTitle,
      description: page.metaDescription,
      path: `/${page.slug}`,
      pageType: slug === 'chi-siamo' ? 'AboutPage' : 'WebPage',
      dateModified: '2026-12-10',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: page.title }],
    });
  }, [page]);

  if (!page) return null;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: page.title }]} />

      <article className="max-w-3xl">
        <p className="text-xs text-[#5c5952]">Ultimo aggiornamento: {page.lastUpdated}</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#292929]">{page.intro}</p>

        <div className="mt-10 space-y-8 border-t border-[#dedbd2] pt-8">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-editorial text-2xl font-medium text-[#171717]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#292929]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 border border-[#dedbd2] bg-white p-5 text-sm text-[#292929]">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="text-[#b08d3c]" aria-hidden="true">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      <div className="mt-12 max-w-3xl">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
