import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { APP_BASE_PATH, stripBasePath, withBasePath } from './basePath.ts';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function readLocation(): { pathname: string; search: string } {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '' };
  }
  const cleanPath = stripBasePath(window.location.pathname, APP_BASE_PATH);
  return {
    pathname: cleanPath,
    search: window.location.search || '',
  };
}

export function sanitizeInternalPath(to: string): string {
  const trimmed = (to ?? '').trim();
  if (!trimmed) return '/';
  // Reject protocol-relative URLs and dangerous schemes
  if (trimmed.startsWith('//') || /^(javascript|data|vbscript):/i.test(trimmed)) {
    return '/';
  }
  const baseOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://articolisacri.example';
  try {
    const parsed = new URL(trimmed, baseOrigin);
    if (parsed.origin !== baseOrigin) {
      return '/';
    }
    const cleanPath = stripBasePath(parsed.pathname, APP_BASE_PATH);
    return `${cleanPath}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [loc, setLoc] = useState(readLocation);

  useEffect(() => {
    const onPopState = () => {
      setLoc(readLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    const safeTo = sanitizeInternalPath(to);
    const url = new URL(safeTo, window.location.origin);
    const nextPath = stripBasePath(url.pathname, APP_BASE_PATH);
    const nextSearch = url.search || '';
    const browserPath = withBasePath(nextPath, APP_BASE_PATH);
    const fullBrowserUrl = `${browserPath}${nextSearch}${url.hash || ''}`;

    if (browserPath !== window.location.pathname || nextSearch !== window.location.search) {
      window.history.pushState({}, '', fullBrowserUrl);
    }
    setLoc({ pathname: nextPath, search: nextSearch });
    if (!url.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname: loc.pathname, search: loc.search, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const safeInternalPath = sanitizeInternalPath(to);
  const hrefForBrowser = safeInternalPath.startsWith('/#')
    ? withBasePath('/', APP_BASE_PATH).replace(/\/$/, '') + safeInternalPath
    : withBasePath(safeInternalPath, APP_BASE_PATH);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(safeInternalPath);
  };

  return (
    <a href={hrefForBrowser} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
