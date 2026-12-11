import { Link } from '../lib/router';
import { CATEGORIES } from '../data/categories';
import { getHomeOccasions } from '../data/occasions';
import { SITE_CONFIG } from '../data/siteConfig';
import { EditorialOrnament } from './SacredIcons';

interface FooterProps {
  onOpenCookiePreferences: () => void;
}

export function Footer({ onOpenCookiePreferences }: FooterProps) {
  const topOccasions = getHomeOccasions().slice(0, 6);

  return (
    <footer className="mt-20 border-t border-[#dedbd2] bg-[#f1ede4] text-[#292929]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <EditorialOrnament className="mb-10" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-editorial text-2xl font-semibold text-[#171717]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="h-6 w-6 shrink-0 text-[#8d702f]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="14" cy="14" r="12.25" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="14" cy="14" r="9.75" stroke="#b08d3c" strokeWidth="0.75" strokeOpacity="0.65" />
                <path
                  d="M14 7.5V20.5M10 11.75H18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>{SITE_CONFIG.siteName}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#5c5952]">
              Guida editoriale italiana dedicata agli oggetti sacri, agli articoli religiosi e alle idee regalo per le ricorrenze cristiane disponibili su Amazon.it.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#5c5952]">
              {SITE_CONFIG.disclosures.amazonMandatory}
            </p>
          </div>

          <nav aria-label="Categorie nel footer">
            <h2 className="font-editorial text-lg font-semibold text-[#171717]">
              Categorie
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categorie/${cat.slug}`}
                    className="text-[#292929] transition-colors hover:text-[#7a5e21]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categorie"
                  className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
                >
                  Tutte le categorie
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Occasioni e guide nel footer">
            <h2 className="font-editorial text-lg font-semibold text-[#171717]">
              Occasioni e guide
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {topOccasions.map((occ) => (
                <li key={occ.slug}>
                  <Link
                    to={`/occasioni/${occ.slug}`}
                    className="text-[#292929] transition-colors hover:text-[#7a5e21]"
                  >
                    Regali per {occ.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/guide"
                  className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
                >
                  Tutte le guide alla scelta
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Informazioni legali e trasparenza">
            <h2 className="font-editorial text-lg font-semibold text-[#171717]">
              Informazioni e trasparenza
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/chi-siamo" className="text-[#292929] hover:text-[#7a5e21]">
                  Chi siamo
                </Link>
              </li>
              <li>
                <Link to="/contatti" className="text-[#292929] hover:text-[#7a5e21]">
                  Contatti
                </Link>
              </li>
              <li>
                <Link to="/informativa-affiliazione" className="text-[#292929] hover:text-[#7a5e21]">
                  Informativa sui link affiliati
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#292929] hover:text-[#7a5e21]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="text-[#292929] hover:text-[#7a5e21]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/termini-di-utilizzo" className="text-[#292929] hover:text-[#7a5e21]">
                  Termini di utilizzo
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#292929] hover:text-[#7a5e21]">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="text-[#292929] hover:text-[#7a5e21]">
                  Sitemap HTML
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="text-left text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
                >
                  Preferenze cookie
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-[#dedbd2] pt-6 text-xs leading-relaxed text-[#5c5952] sm:flex sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.siteName}. Tutti i diritti riservati.
          </p>
          <p className="mt-2 sm:mt-0">
            Amazon e il logo Amazon sono marchi di Amazon.com, Inc. o delle sue affiliate.
          </p>
        </div>
      </div>
    </footer>
  );
}
