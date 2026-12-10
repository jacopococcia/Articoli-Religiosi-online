import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRobotsContent,
  buildStructuredDataGraph,
  resolveAbsoluteUrl,
} from './seo';

test('resolveAbsoluteUrl resolves relative paths against canonical base URL', () => {
  assert.equal(
    resolveAbsoluteUrl('/categorie/rosari-e-corone', 'https://www.esempio.it/'),
    'https://www.esempio.it/categorie/rosari-e-corone'
  );
  assert.equal(
    resolveAbsoluteUrl('https://cdn.example.com/img.jpg', 'https://www.esempio.it'),
    'https://cdn.example.com/img.jpg'
  );
});

test('buildRobotsContent emits noindex for search/404 and rich preview directives for indexable pages', () => {
  assert.equal(buildRobotsContent(true), 'noindex, follow');
  assert.equal(
    buildRobotsContent(false),
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
});

test('buildStructuredDataGraph outputs linked @graph with Organization, WebSite, WebPage, BreadcrumbList, Article, and FAQPage only when FAQs exist', () => {
  const result = buildStructuredDataGraph(
    {
      title: 'Come scegliere un rosario | Articoli Sacri online',
      description: 'Guida completa alla scelta del rosario.',
      path: '/guide/come-scegliere-un-rosario-da-regalare',
      pageType: 'WebPage',
      ogType: 'article',
      breadcrumbs: [
        { label: 'Home', href: '/' },
        { label: 'Guide', href: '/guide' },
        { label: 'Come scegliere un rosario' },
      ],
      speakableSelectors: ['h1', '[data-speakable="true"]'],
      article: {
        headline: 'Come scegliere un rosario da regalare',
        description: 'Guida completa',
        datePublished: '2026-10-12',
        dateModified: '2026-12-01',
        section: 'Guida alla scelta',
        wordCount: 420,
      },
      faqs: [
        {
          question: 'Quale legno è migliore?',
          answer: 'Il legno di ulivo è leggero e resistente.',
        },
      ],
    },
    'https://www.esempio-articolisacrionline.it'
  );

  assert.equal(result['@context'], 'https://schema.org');
  const graph = result['@graph'] as Record<string, unknown>[];
  assert.ok(Array.isArray(graph));

  const types = graph.map((n) => n['@type']);
  assert.ok(types.includes('Organization'));
  assert.ok(types.includes('WebSite'));
  assert.ok(types.includes('WebPage'));
  assert.ok(types.includes('BreadcrumbList'));
  assert.ok(types.includes('Article'));
  assert.ok(types.includes('FAQPage'));

  const org = graph.find((n) => n['@type'] === 'Organization')!;
  assert.equal(
    org.publishingPrinciples,
    'https://www.esempio-articolisacrionline.it/informativa-affiliazione'
  );

  const article = graph.find((n) => n['@type'] === 'Article')!;
  assert.equal(article.wordCount, 420);
  assert.ok(article.speakable);
});

test('buildStructuredDataGraph omits FAQPage and incomplete Product schema when not visibly present', () => {
  const result = buildStructuredDataGraph(
    {
      title: 'Rosario in ulivo | Articoli Sacri online',
      description: 'Scheda dimostrativa.',
      path: '/prodotto/rosario-classico-legno-ulivo-bronzo',
      pageType: 'ItemPage',
    },
    'https://www.esempio-articolisacrionline.it'
  );

  const graph = result['@graph'] as Record<string, unknown>[];
  const types = graph.map((n) => n['@type']);
  assert.equal(types.includes('FAQPage'), false);
  assert.equal(types.includes('Product'), false);
  assert.equal(types.includes('ItemPage'), true);
});
