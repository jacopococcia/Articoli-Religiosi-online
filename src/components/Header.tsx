import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';
import { SearchBar } from './SearchBar';

const PRIMARY_LINKS = [
  { label: 'Categorie', href: '/categorie' },
  { label: 'Occasioni', href: '/occasioni' },
  { label: 'Guide', href: '/guide' },
  { label: 'Catalogo', href: '/ricerca' },
  { label: 'Trasparenza', href: '/informativa-affiliazione' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useRouter();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="relative z-40 border-b border-[#dedbd2] bg-[#f8f6f0]/95 backdrop-blur-sm md:sticky md:top-0">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:px-8">
        {/* Zone 1: Minimalist single-line emblem + wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-editorial text-xl font-semibold tracking-tight text-[#171717] whitespace-nowrap shrink-0 transition-colors hover:text-[#7a5e21] sm:gap-2.5 sm:text-2xl"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            className="h-6 w-6 shrink-0 text-[#8d702f] sm:h-7 sm:w-7"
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

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Navigazione principale" className="hidden md:flex items-center gap-7">
          {PRIMARY_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 ${
                  active
                    ? 'text-[#171717] border-b border-[#b08d3c]'
                    : 'text-[#292929] hover:text-[#7a5e21]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary utility (search on desktop, search + menu controls on mobile) */}
        <div className="hidden md:flex items-center shrink-0">
          <SearchBar compact id="header-search" />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/ricerca"
            aria-label="Apri ricerca nel catalogo"
            className="flex h-11 w-11 items-center justify-center text-[#171717] transition-colors hover:text-[#7a5e21]"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center text-[#171717] transition-colors hover:text-[#7a5e21]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#dedbd2] bg-[#f8f6f0] px-4 py-5 md:hidden"
        >
          <div className="mb-5">
            <SearchBar id="mobile-menu-search" onSubmitted={() => setMobileOpen(false)} />
          </div>

          <nav aria-label="Menu mobile" className="space-y-1 border-b border-[#dedbd2] pb-4">
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block py-2.5 text-base font-medium transition-colors ${
                  isActive(item.href) ? 'text-[#7a5e21]' : 'text-[#171717] hover:text-[#7a5e21]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4">
            <p className="mb-2 text-xs font-medium text-[#5c5952]">Categorie principali</p>
            <ul className="grid grid-cols-1 gap-1.5">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/categorie/${category.slug}`}
                    className="block py-1.5 text-sm text-[#292929] hover:text-[#7a5e21]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
