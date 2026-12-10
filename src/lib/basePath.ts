export function normalizeBasePath(raw: string): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed || trimmed === '/' || trimmed === './' || trimmed === '.') {
    return '';
  }
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '');
}

export function detectAppBasePath(
  envBaseUrl: string | undefined,
  moduleUrl: string | undefined
): string {
  const explicit = normalizeBasePath(envBaseUrl ?? '');
  if (explicit) {
    return explicit;
  }

  if (moduleUrl) {
    try {
      const parsed = new URL(moduleUrl);
      const assetsIndex = parsed.pathname.indexOf('/assets/');
      if (assetsIndex > 0) {
        return normalizeBasePath(parsed.pathname.slice(0, assetsIndex));
      }
    } catch {
      // Ignore malformed module URLs
    }
  }

  return '';
}

export const APP_BASE_PATH = detectAppBasePath(
  typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '',
  typeof import.meta !== 'undefined' ? import.meta.url : ''
);

export function stripBasePath(pathname: string, basePath: string = APP_BASE_PATH): string {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (!basePath) {
    return clean;
  }
  if (clean === basePath) {
    return '/';
  }
  if (clean.startsWith(`${basePath}/`)) {
    const rest = clean.slice(basePath.length);
    return rest || '/';
  }
  return clean;
}

export function withBasePath(path: string, basePath: string = APP_BASE_PATH): string {
  const trimmed = (path ?? '').trim();
  if (!trimmed) {
    return basePath ? `${basePath}/` : '/';
  }
  if (
    trimmed.startsWith('#') ||
    /^(https?:|mailto:|tel:|data:|blob:)/i.test(trimmed)
  ) {
    return trimmed;
  }
  if (!basePath) {
    return trimmed;
  }
  if (trimmed === basePath || trimmed.startsWith(`${basePath}/`)) {
    return trimmed;
  }
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${basePath}${normalized}`;
}

export function resolveAssetUrl(assetPath: string, basePath: string = APP_BASE_PATH): string {
  return withBasePath(assetPath, basePath);
}
