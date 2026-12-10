export const DEFAULT_AMAZON_TAG = '280177-21';

export interface AffiliateUrlInput {
  asin?: string;
  amazonUrl?: string;
  searchQuery?: string;
  isExample?: boolean;
  tag?: string;
}

export interface AffiliateLinkResult {
  url: string;
  tag: string;
  mode: 'asin' | 'amazon-url' | 'example-search';
  isAffiliate: true;
  destinationHost: 'www.amazon.it';
  rel: 'sponsored noopener noreferrer';
  linkType: 'affiliate';
}

const ASIN_PATTERN = /^[A-Z0-9]{10}$/;

export function getConfiguredAffiliateTag(explicitTag?: string): string {
  if (explicitTag && explicitTag.trim().length > 0) {
    return explicitTag.trim();
  }
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const fromEnv = env?.VITE_AMAZON_AFFILIATE_TAG;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.trim();
  }
  return DEFAULT_AMAZON_TAG;
}

export function normalizeAsin(asin: string): string {
  return asin.trim().toUpperCase();
}

export function validateAsin(asin: string): boolean {
  if (typeof asin !== 'string') return false;
  return ASIN_PATTERN.test(normalizeAsin(asin));
}

export function isAllowedAmazonItalyUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    return host === 'www.amazon.it' || host === 'amazon.it';
  } catch {
    return false;
  }
}

/**
 * Generates a direct Amazon.it DP affiliate URL from a verified 10-character ASIN.
 * Throws if the ASIN is malformed to prevent broken links in production catalogs.
 */
export function buildAmazonAsinUrl(asin: string, explicitTag?: string): string {
  const normalized = normalizeAsin(asin);
  if (!validateAsin(normalized)) {
    throw new Error(`ASIN non valido: "${asin}". Deve contenere esattamente 10 caratteri alfanumerici.`);
  }
  const tag = getConfiguredAffiliateTag(explicitTag);
  return `https://www.amazon.it/dp/${normalized}?tag=${encodeURIComponent(tag)}`;
}

/**
 * Centralized affiliate link builder supporting verified ASINs, existing Amazon.it URLs,
 * and safe non-broken Amazon.it search URLs for clearly marked demo items.
 * Never cloaks or hides the amazon.it destination.
 */
export function buildAmazonAffiliateUrl(input: AffiliateUrlInput): AffiliateLinkResult {
  const tag = getConfiguredAffiliateTag(input.tag);

  // 1. Direct verified ASIN for real products
  if (!input.isExample && input.asin && validateAsin(input.asin)) {
    return {
      url: buildAmazonAsinUrl(input.asin, tag),
      tag,
      mode: 'asin',
      isAffiliate: true,
      destinationHost: 'www.amazon.it',
      rel: 'sponsored noopener noreferrer',
      linkType: 'affiliate',
    };
  }

  // 2. Existing Amazon.it product/category URL (transparently normalized to https://www.amazon.it)
  if (!input.isExample && input.amazonUrl && isAllowedAmazonItalyUrl(input.amazonUrl)) {
    const parsed = new URL(input.amazonUrl);
    parsed.protocol = 'https:';
    parsed.hostname = 'www.amazon.it';
    parsed.searchParams.set('tag', tag);
    return {
      url: parsed.toString(),
      tag,
      mode: 'amazon-url',
      isAffiliate: true,
      destinationHost: 'www.amazon.it',
      rel: 'sponsored noopener noreferrer',
      linkType: 'affiliate',
    };
  }

  // 3. Safe fallback for demo/example items so clicking never lands on an Amazon 404 page
  const cleanQuery = (input.searchQuery ?? 'oggetti sacri religiosi').trim() || 'oggetti sacri religiosi';
  const searchUrl = `https://www.amazon.it/s?k=${encodeURIComponent(cleanQuery)}&tag=${encodeURIComponent(tag)}`;

  return {
    url: searchUrl,
    tag,
    mode: 'example-search',
    isAffiliate: true,
    destinationHost: 'www.amazon.it',
    rel: 'sponsored noopener noreferrer',
    linkType: 'affiliate',
  };
}
