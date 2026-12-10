import { useState } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { LEGAL_PAGES } from './data/legal';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { CategoriesIndexPage } from './pages/CategoriesIndexPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { OccasionsIndexPage } from './pages/OccasionsIndexPage';
import { OccasionDetailPage } from './pages/OccasionDetailPage';
import { GuidesIndexPage } from './pages/GuidesIndexPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { LegalPage } from './pages/LegalPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';
import { NotFoundPage } from './pages/NotFoundPage';

function safeDecodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

function AppRoutes() {
  const { pathname } = useRouter();

  if (pathname === '/' || pathname === '') {
    return <HomePage />;
  }

  if (pathname === '/categorie') {
    return <CategoriesIndexPage />;
  }
  if (pathname.startsWith('/categorie/')) {
    return <CategoryDetailPage slug={safeDecodeSlug(pathname.slice('/categorie/'.length))} />;
  }

  if (pathname === '/occasioni') {
    return <OccasionsIndexPage />;
  }
  if (pathname.startsWith('/occasioni/')) {
    return <OccasionDetailPage slug={safeDecodeSlug(pathname.slice('/occasioni/'.length))} />;
  }

  if (pathname === '/guide') {
    return <GuidesIndexPage />;
  }
  if (pathname.startsWith('/guide/')) {
    return <GuideDetailPage slug={safeDecodeSlug(pathname.slice('/guide/'.length))} />;
  }

  if (pathname.startsWith('/prodotto/')) {
    return <ProductDetailPage slug={safeDecodeSlug(pathname.slice('/prodotto/'.length))} />;
  }

  if (pathname === '/ricerca') {
    return <SearchPage />;
  }

  if (pathname === '/contatti') {
    return <ContactPage />;
  }

  if (pathname === '/sitemap') {
    return <SitemapPage />;
  }

  const legalKey = pathname.slice(1);
  if (LEGAL_PAGES[legalKey]) {
    return <LegalPage slug={legalKey} />;
  }

  return <NotFoundPage />;
}

export default function App() {
  const [cookiePreferencesOpen, setCookiePreferencesOpen] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-[#f8f6f0] text-[#171717]">
        <a
          href="#contenuto-principale"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Salta al contenuto principale
        </a>

        <Header />

        <main id="contenuto-principale" className="flex-1">
          <AppRoutes />
        </main>

        <Footer onOpenCookiePreferences={() => setCookiePreferencesOpen(true)} />

        <WhatsAppButton raisedForBanner={cookieBannerVisible} />

        <CookieBanner
          forceOpen={cookiePreferencesOpen}
          onCloseForceOpen={() => setCookiePreferencesOpen(false)}
          onVisibilityChange={setCookieBannerVisible}
        />
      </div>
    </RouterProvider>
  );
}
