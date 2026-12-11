import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';
import { AffiliateDisclosure } from '../components/AffiliateDisclosure';
import { CategoryIcon, EditorialOrnament } from '../components/SacredIcons';

export function CategoriesIndexPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Categorie di oggetti sacri e articoli religiosi | ${SITE_CONFIG.siteName}`,
      description:
        'Tutte le categorie di articoli religiosi: rosari, croci e crocifissi, medagliette, gioielli religiosi, icone sacre, statue e candele su Amazon.it.',
      path: '/categorie',
      pageType: 'CollectionPage',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Categorie' }],
      itemList: CATEGORIES.map((c) => ({
        name: c.name,
        url: `/categorie/${c.slug}`,
      })),
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Categorie' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Archivio tematico</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          Categorie di oggetti sacri e articoli religiosi
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#292929]">
          Ogni categoria raccoglie le principali tipologie disponibili su Amazon.it, accompagnate da sottocategorie ordinate, consigli pratici e schede di esempio trasparenti.
        </p>
      </header>

      <EditorialOrnament className="mt-8" />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {CATEGORIES.map((category) => {
          const count = PRODUCTS.filter((p) => p.category === category.slug).length;
          return (
            <article
              key={category.slug}
              className="group grid grid-cols-1 border border-[#dedbd2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#b08d3c] hover:shadow-[0_12px_28px_-18px_rgba(23,23,23,0.16)] sm:grid-cols-12"
            >
              <Link
                to={`/categorie/${category.slug}`}
                className="block border-b border-[#f1ede4] sm:col-span-5 sm:border-b-0 sm:border-r"
              >
                <ResilientImage
                  src={category.imageUrl}
                  alt={category.imageAlt}
                  aspectClassName="aspect-[4/3] sm:h-full sm:aspect-auto"
                />
              </Link>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#dedbd2] bg-[#f8f6f0] text-[#171717] transition-colors group-hover:border-[#b08d3c] group-hover:text-[#7a5e21]">
                      <CategoryIcon slug={category.slug} className="h-5 w-5" />
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5c5952]">
                      <span>{category.subcategories.length} sottocategorie</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {count} {count === 1 ? 'scheda esempio' : 'schede esempio'}
                      </span>
                    </div>
                  </div>
                  <h2 className="mt-3.5 font-editorial text-2xl font-medium text-[#171717]">
                    <Link
                      to={`/categorie/${category.slug}`}
                      className="transition-colors hover:text-[#7a5e21]"
                    >
                      {category.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#292929]">
                    {category.description}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#5c5952]">
                    {category.subcategories.slice(0, 5).join(' · ')}
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    to={`/categorie/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a5e21] hover:text-[#171717]"
                  >
                    <span>Esplora la categoria</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-14">
        <AffiliateDisclosure compact />
      </div>
    </div>
  );
}
