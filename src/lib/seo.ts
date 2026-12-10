import { SITE_CONFIG } from '../data/siteConfig';
import { MEDIA_ASSETS } from '../data/media';
import type { BreadcrumbItem, FaqItem } from '../types/catalog';

export type PageSchemaType =
  | 'WebPage'
  | 'CollectionPage'
  | 'SearchResultsPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'ItemPage';

export interface PageSeoConfig {
  title: string;
  description: string;
  path: string;
  pageType?: PageSchemaType;
  ogType?: 'website' | 'article';
  imageUrl?: string;
  imageAlt?: string;
  noindex?: boolean;
  dateModified?: string;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
  itemList?: { name: string; url: string }[];
  speakableSelectors?: string[];
  article?: {
    headline: string;
    datePublished: string;
    dateModified: string;
    description: string;
    section: string;
    wordCount: number;
    imageUrl?: string;
  };
}

export function resolveAbsoluteUrl(pathOrUrl: string, baseUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanBase}${cleanPath}`;
}

function getBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return SITE_CONFIG.siteUrl;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(selector: string, attrs: Record<string, string>): void {
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    document.head.appendChild(link);
  }
  for (const [k, v] of Object.entries(attrs)) {
    link.setAttribute(k, v);
  }
}

export function buildRobotsContent(noindex?: boolean): string {
  if (noindex) {
    return 'noindex, follow';
  }
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function buildStructuredDataGraph(
  config: PageSeoConfig,
  explicitBaseUrl?: string
): Record<string, unknown> {
  const baseUrl = (explicitBaseUrl ?? getBaseUrl()).replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${config.path === '/' ? '/' : config.path}`;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const webpageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;
  const primaryImageUrl = resolveAbsoluteUrl(config.imageUrl ?? MEDIA_ASSETS.heroAtelier, baseUrl);

  const graph: Record<string, unknown>[] = [];

  graph.push({
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_CONFIG.siteName,
    url: `${baseUrl}/`,
    description: SITE_CONFIG.tagline,
    publishingPrinciples: `${baseUrl}/informativa-affiliazione`,
    knowsAbout: [
      'Oggetti sacri',
      'Articoli religiosi cattolici',
      'Rosari e corone',
      'Croci e crocifissi',
      'Medaglie religiose',
      'Regali per battesimo, Prima Comunione, Cresima e matrimonio religioso',
    ],
  });

  graph.push({
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_CONFIG.siteName,
    url: `${baseUrl}/`,
    inLanguage: 'it-IT',
    publisher: { '@id': orgId },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/ricerca?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  });

  const webPageNode: Record<string, unknown> = {
    '@type': config.pageType ?? 'WebPage',
    '@id': webpageId,
    url: canonicalUrl,
    name: config.title,
    description: config.description,
    inLanguage: 'it-IT',
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: primaryImageUrl,
    },
  };

  if (config.dateModified) {
    webPageNode.dateModified = config.dateModified;
  }

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    webPageNode.breadcrumb = { '@id': breadcrumbId };
  }

  if (config.speakableSelectors && config.speakableSelectors.length > 0) {
    webPageNode.speakable = {
      '@type': 'SpeakableSpecification',
      cssSelector: config.speakableSelectors,
    };
  }

  graph.push(webPageNode);

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: config.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.label,
        item: crumb.href ? resolveAbsoluteUrl(crumb.href, baseUrl) : canonicalUrl,
      })),
    });
  }

  if (config.itemList && config.itemList.length > 0) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#itemlist`,
      mainEntityOfPage: { '@id': webpageId },
      numberOfItems: config.itemList.length,
      itemListElement: config.itemList.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: resolveAbsoluteUrl(item.url, baseUrl),
      })),
    });
  }

  if (config.article) {
    const articleImage = resolveAbsoluteUrl(config.article.imageUrl ?? primaryImageUrl, baseUrl);
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: config.article.headline,
      description: config.article.description,
      articleSection: config.article.section,
      wordCount: config.article.wordCount,
      datePublished: config.article.datePublished,
      dateModified: config.article.dateModified,
      inLanguage: 'it-IT',
      image: [articleImage],
      author: {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_CONFIG.siteName,
        url: `${baseUrl}/chi-siamo`,
      },
      publisher: { '@id': orgId },
      mainEntityOfPage: { '@id': webpageId },
      ...(config.speakableSelectors && config.speakableSelectors.length > 0
        ? {
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: config.speakableSelectors,
            },
          }
        : {}),
    });
  }

  // Only emit FAQPage when visible FAQs are actually rendered on the page
  if (config.faqs && config.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntityOfPage: { '@id': webpageId },
      inLanguage: 'it-IT',
      mainEntity: config.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function applyPageSeo(config: PageSeoConfig): void {
  if (typeof document === 'undefined') return;

  const baseUrl = getBaseUrl().replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${config.path === '/' ? '/' : config.path}`;
  const ogImageUrl = resolveAbsoluteUrl(config.imageUrl ?? MEDIA_ASSETS.heroAtelier, baseUrl);
  const ogImageAlt =
    config.imageAlt ??
    `${SITE_CONFIG.siteName} — Selezione di oggetti sacri e idee regalo religiose su Amazon.it`;

  document.title = config.title;
  upsertMeta('meta[name="description"]', 'name', 'description', config.description);
  upsertMeta('meta[name="robots"]', 'name', 'robots', buildRobotsContent(config.noindex));

  upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
  upsertLink('link[rel="alternate"][hreflang="it-IT"]', {
    rel: 'alternate',
    hreflang: 'it-IT',
    href: canonicalUrl,
  });
  upsertLink('link[rel="alternate"][hreflang="x-default"]', {
    rel: 'alternate',
    hreflang: 'x-default',
    href: canonicalUrl,
  });

  upsertMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', config.ogType ?? 'website');
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.siteName);
  upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', SITE_CONFIG.locale);
  upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);

  upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);
  upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

  const scriptId = 'segni-di-fede-jsonld';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  const graph = buildStructuredDataGraph(config, baseUrl);
  scriptEl.textContent = serializeJsonLd(graph);
}
