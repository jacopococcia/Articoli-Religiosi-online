import { useEffect } from 'react';
import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { GUIDES } from '../data/guides';
import { OCCASIONS } from '../data/occasions';
import { PRODUCTS } from '../data/products';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function SitemapPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Sitemap HTML | ${SITE_CONFIG.siteName}`,
      description: `Mappa completa delle pagine di ${SITE_CONFIG.siteName}: categorie, occasioni religiose, guide editoriali, schede e informative.`,
      path: '/sitemap',
      pageType: 'CollectionPage',
      breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Sitemap HTML' }],
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Sitemap HTML' }]} />

      <header className="max-w-3xl">
        <p className="text-xs font-medium text-[#7a5e21]">Indice del sito</p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
          Sitemap HTML
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5c5952]">
          Elenco ordinato di tutte le sezioni editoriali, categorie, pagine per occasione e informative legali di {SITE_CONFIG.siteName}.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">Categorie principali</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/categorie" className="font-medium text-[#7a5e21] hover:underline">
                Indice categorie
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/categorie/${c.slug}`} className="text-[#292929] hover:text-[#7a5e21]">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">Occasioni religiose</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/occasioni" className="font-medium text-[#7a5e21] hover:underline">
                Indice occasioni religiose
              </Link>
            </li>
            {OCCASIONS.map((o) => (
              <li key={o.slug}>
                <Link to={`/occasioni/${o.slug}`} className="text-[#292929] hover:text-[#7a5e21]">
                  {o.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">Guide editoriali</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/guide" className="font-medium text-[#7a5e21] hover:underline">
                Tutte le guide alla scelta
              </Link>
            </li>
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link to={`/guide/${g.slug}`} className="text-[#292929] hover:text-[#7a5e21]">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-medium text-[#171717]">
            Informative e pagine istituzionali
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="text-[#292929] hover:text-[#7a5e21]">Homepage</Link></li>
            <li><Link to="/ricerca" className="text-[#292929] hover:text-[#7a5e21]">Catalogo e ricerca</Link></li>
            <li><Link to="/chi-siamo" className="text-[#292929] hover:text-[#7a5e21]">Chi siamo</Link></li>
            <li><Link to="/contatti" className="text-[#292929] hover:text-[#7a5e21]">Contatti</Link></li>
            <li><Link to="/informativa-affiliazione" className="text-[#292929] hover:text-[#7a5e21]">Informativa sui link affiliati</Link></li>
            <li><Link to="/privacy-policy" className="text-[#292929] hover:text-[#7a5e21]">Privacy Policy</Link></li>
            <li><Link to="/cookie-policy" className="text-[#292929] hover:text-[#7a5e21]">Cookie Policy</Link></li>
            <li><Link to="/termini-di-utilizzo" className="text-[#292929] hover:text-[#7a5e21]">Termini di utilizzo</Link></li>
            <li><Link to="/disclaimer" className="text-[#292929] hover:text-[#7a5e21]">Disclaimer</Link></li>
          </ul>
        </section>
      </div>

      <section className="mt-12 border-t border-[#dedbd2] pt-8">
        <h2 className="font-editorial text-2xl font-medium text-[#171717]">
          Schede dimostrativo-orientative ({PRODUCTS.length})
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Link to={`/prodotto/${p.slug}`} className="text-[#292929] hover:text-[#7a5e21]">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
