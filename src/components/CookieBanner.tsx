import { useEffect, useState } from 'react';
import { Link } from '../lib/router';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  decidedAt: string;
}

const STORAGE_KEY = 'segni_di_fede_cookie_consent_v1';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function syncGoogleConsent(analyticsGranted: boolean): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('consent', 'update', {
    analytics_storage: analyticsGranted ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

export function readStoredCookiePreferences(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === 'boolean' && typeof parsed.decidedAt === 'string') {
      return {
        necessary: true,
        analytics: parsed.analytics,
        decidedAt: parsed.decidedAt,
      };
    }
    return null;
  } catch {
    return null;
  }
}

interface CookieBannerProps {
  forceOpen: boolean;
  onCloseForceOpen: () => void;
  onVisibilityChange?: (visible: boolean) => void;
}

export function CookieBanner({ forceOpen, onCloseForceOpen, onVisibilityChange }: CookieBannerProps) {
  const [saved, setSaved] = useState<CookiePreferences | null>(() => readStoredCookiePreferences());
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(saved?.analytics ?? false);
  const isVisible = !saved || forceOpen;

  useEffect(() => {
    onVisibilityChange?.(isVisible);
  }, [isVisible, onVisibilityChange]);

  useEffect(() => {
    if (saved) {
      syncGoogleConsent(saved.analytics);
    }
  }, [saved]);

  useEffect(() => {
    if (forceOpen) {
      setShowCustomize(true);
      setAnalyticsEnabled(saved?.analytics ?? false);
    }
  }, [forceOpen, saved]);

  const persistChoice = (analytics: boolean) => {
    const next: CookiePreferences = {
      necessary: true,
      analytics,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues in private mode
    }
    syncGoogleConsent(analytics);
    setSaved(next);
    setShowCustomize(false);
    onCloseForceOpen();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-label="Gestione preferenze cookie"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#dedbd2] bg-white/98 shadow-sm"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-2.5 sm:px-6 sm:py-3.5 lg:px-8">
        {!showCustomize ? (
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p className="text-xs leading-snug text-[#292929] md:max-w-2xl">
              Usiamo solo archiviazione tecnica senza consenso.{' '}
              <Link
                to="/cookie-policy"
                className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
              >
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => persistChoice(false)}
                className="min-h-[36px] rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-3 py-1 text-xs font-medium text-[#171717] transition-colors hover:border-[#b08d3c] whitespace-nowrap"
              >
                Solo tecnici
              </button>
              <button
                type="button"
                onClick={() => setShowCustomize(true)}
                className="min-h-[36px] rounded-sm border border-[#dedbd2] bg-white px-3 py-1 text-xs font-medium text-[#292929] transition-colors hover:border-[#b08d3c] whitespace-nowrap"
              >
                Personalizza
              </button>
              <button
                type="button"
                onClick={() => persistChoice(true)}
                className="min-h-[36px] rounded-sm bg-[#171717] px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-[#292929] whitespace-nowrap"
              >
                Accetta
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 py-1">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-editorial text-lg font-semibold text-[#171717]">
                Preferenze cookie
              </h2>
              {saved && (
                <button
                  type="button"
                  onClick={() => {
                    setShowCustomize(false);
                    onCloseForceOpen();
                  }}
                  className="text-xs text-[#5c5952] underline underline-offset-4 hover:text-[#171717]"
                >
                  Chiudi
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border border-[#dedbd2] bg-[#f8f6f0] p-3">
                <p className="text-xs font-semibold text-[#171717]">
                  Tecnici e necessari (sempre attivi)
                </p>
                <p className="mt-1 text-xs text-[#5c5952]">
                  Necessari per ricordare la scelta di consenso e garantire la normale navigazione.
                </p>
              </div>
              <label className="flex cursor-pointer items-start gap-3 border border-[#dedbd2] bg-white p-3">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#171717]"
                />
                <span>
                  <span className="block text-xs font-semibold text-[#171717]">
                    Analitici opzionali
                  </span>
                  <span className="mt-1 block text-xs text-[#5c5952]">
                    Disattivati per impostazione predefinita fino a esplicito consenso.
                  </span>
                </span>
              </label>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => persistChoice(false)}
                className="min-h-[38px] rounded-sm border border-[#dedbd2] bg-[#f8f6f0] px-4 py-1.5 text-xs font-medium text-[#171717] hover:border-[#b08d3c]"
              >
                Rifiuta opzionali
              </button>
              <button
                type="button"
                onClick={() => persistChoice(analyticsEnabled)}
                className="min-h-[38px] rounded-sm bg-[#171717] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#292929]"
              >
                Salva preferenze
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
