import type { GuideArticle, Product } from '../types/catalog';

export interface RssFeedOptions {
  siteName: string;
  siteUrl: string;
  description: string;
  language?: string;
  guides: GuideArticle[];
  products: Product[];
  buildDate?: Date;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function toRfc822Date(isoDateOrDate: string | Date): string {
  const date =
    isoDateOrDate instanceof Date
      ? isoDateOrDate
      : new Date(`${isoDateOrDate}T09:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return new Date('2026-12-13T09:00:00Z').toUTCString();
  }
  return date.toUTCString();
}

function resolveMediaMimeType(url: string): string {
  const lower = url.toLowerCase();
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.png')) return 'image/png';
  return 'image/jpeg';
}

function toAbsoluteUrl(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildRssXml(options: RssFeedOptions): string {
  const {
    siteName,
    siteUrl,
    description,
    language = 'it-IT',
    guides,
    products,
    buildDate = new Date('2026-12-13T09:00:00Z'),
  } = options;

  const cleanBase = siteUrl.replace(/\/+$/, '');
  const selfUrl = `${cleanBase}/rss.xml`;

  const sortedGuides = [...guides].sort((a, b) =>
    (b.updatedDate || b.publishedDate).localeCompare(a.updatedDate || a.publishedDate)
  );

  const guideItems = sortedGuides.map((guide) => {
    const link = toAbsoluteUrl(cleanBase, `/guide/${guide.slug}`);
    const imgUrl = toAbsoluteUrl(cleanBase, guide.imageUrl);
    const mime = resolveMediaMimeType(imgUrl);
    const pubDate = toRfc822Date(guide.updatedDate || guide.publishedDate);

    return [
      '    <item>',
      `      <title>${escapeXml(guide.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${pubDate}</pubDate>`,
      `      <category>${escapeXml(guide.topicLabel)}</category>`,
      `      <description>${escapeXml(guide.excerpt)}</description>`,
      `      <media:content url="${escapeXml(imgUrl)}" medium="image" type="${mime}" />`,
      '    </item>',
    ].join('\n');
  });

  const productItems = products.map((product, index) => {
    const link = toAbsoluteUrl(cleanBase, `/prodotto/${product.slug}`);
    const imgUrl = toAbsoluteUrl(cleanBase, product.imageUrl);
    const mime = resolveMediaMimeType(imgUrl);
    // Deterministic descending timestamps in Dec 2026 for catalog showcase entries
    const itemDate = new Date(Date.UTC(2026, 11, 10, 12, 0, 0) - index * 3600 * 1000);

    return [
      '    <item>',
      `      <title>${escapeXml(product.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `      <pubDate>${toRfc822Date(itemDate)}</pubDate>`,
      `      <category>${escapeXml(product.subcategory)}</category>`,
      `      <description>${escapeXml(product.shortDescription)}</description>`,
      `      <media:content url="${escapeXml(imgUrl)}" medium="image" type="${mime}" />`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">',
    '  <channel>',
    `    <title>${escapeXml(siteName)}</title>`,
    `    <link>${escapeXml(`${cleanBase}/`)}</link>`,
    `    <description>${escapeXml(description)}</description>`,
    `    <language>${escapeXml(language)}</language>`,
    `    <lastBuildDate>${toRfc822Date(buildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    `    <generator>${escapeXml(siteName)}</generator>`,
    ...guideItems,
    ...productItems,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}
