import { useEffect } from 'react';
import { Link } from '../lib/router';
import { SITE_CONFIG } from '../data/siteConfig';
import { applyPageSeo } from '../lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    applyPageSeo({
      title: `Pagina non trovata | ${SITE_CONFIG.siteName}`,
      description: 'La pagina richiesta non è disponibile. Esplora le categorie o torna alla homepage.',
      path: '/404',
      noindex: true,
    });
  }, []);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-medium text-[#7a5e21]">Errore 404</p>
      <h1 className="mt-2 font-editorial text-4xl font-medium text-[#171717] sm:text-5xl">
        Pagina non trovata
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5c5952]">
        L’indirizzo richiesto potrebbe essere cambiato o non essere più disponibile. Puoi tornare alla homepage o consultare l’indice delle categorie.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#292929]"
        >
          Torna alla homepage
        </Link>
        <Link
          to="/categorie"
          className="inline-flex min-h-[44px] items-center rounded-sm border border-[#dedbd2] bg-white px-5 py-2.5 text-sm font-medium text-[#171717] hover:border-[#b08d3c]"
        >
          Esplora le categorie
        </Link>
      </div>
    </div>
  );
}
