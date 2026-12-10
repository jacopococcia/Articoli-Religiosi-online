import test from 'node:test';
import assert from 'node:assert/strict';
import { searchCatalog, levenshteinDistance } from './search';
import { EMPTY_FILTERS, filterProducts } from './filters';
import type { Category, Occasion, Product } from '../types/catalog';

const SAMPLE_CATEGORIES: Category[] = [
  {
    slug: 'rosari-e-corone',
    name: 'Rosari e corone',
    shortName: 'Rosari',
    description: 'Rosari in legno, metallo e argento.',
    metaTitle: 'Rosari',
    metaDescription: 'Rosari',
    editorialIntro: [],
    buyingAdvice: [],
    subcategories: ['Rosari in legno', 'Portarosari'],
    relatedCategories: [],
    relatedGuides: [],
    imageUrl: '/img/rosario.jpg',
    imageAlt: 'Rosario',
    faqs: [],
  },
  {
    slug: 'medaglie-e-medagliette',
    name: 'Medaglie e medagliette',
    shortName: 'Medaglie',
    description: 'Medagliette della Madonna e dei santi.',
    metaTitle: 'Medaglie',
    metaDescription: 'Medaglie',
    editorialIntro: [],
    buyingAdvice: [],
    subcategories: ['Medaglie della Madonna', 'Medagliette battesimo'],
    relatedCategories: [],
    relatedGuides: [],
    imageUrl: '/img/medaglia.jpg',
    imageAlt: 'Medaglia',
    faqs: [],
  },
];

const SAMPLE_OCCASIONS: Occasion[] = [
  {
    slug: 'regali-battesimo',
    name: 'Battesimo',
    shortName: 'Battesimo',
    h1: 'Regali per il battesimo',
    metaTitle: 'Regali battesimo',
    metaDescription: 'Idee battesimo',
    summary: 'Idee regalo religiose per il battesimo.',
    introParagraphs: [],
    practicalTips: [],
    relatedCategories: [],
    relatedGuides: [],
    faqs: [],
  },
];

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    asin: 'B00DEMO001',
    title: 'Rosario in legno di ulivo con croce in bronzo',
    slug: 'rosario-legno-ulivo',
    category: 'rosari-e-corone',
    subcategory: 'Rosari in legno',
    occasions: ['regali-prima-comunione', 'regali-pellegrinaggio'],
    recipient: ['Uomo', 'Donna'],
    material: 'Legno di ulivo',
    style: 'Artigianale',
    giftIdea: true,
    shortDescription: 'Rosario classico con grani torniti in legno naturale.',
    editorialNotes: 'Nota',
    highlights: ['Grani in legno di ulivo'],
    imageUrl: '/img/rosario.jpg',
    imageAlt: 'Rosario in ulivo',
    isExample: true,
  },
  {
    id: 'p2',
    asin: 'B00DEMO002',
    title: 'Medaglietta della Vergine Maria in argento 925',
    slug: 'medaglietta-vergine-argento',
    category: 'medaglie-e-medagliette',
    subcategory: 'Medagliette battesimo',
    occasions: ['regali-battesimo', 'devozione-mariana'],
    recipient: ['Bambini', 'Donna'],
    material: 'Argento 925',
    style: 'Classico',
    devotion: 'Devozione mariana',
    giftIdea: true,
    shortDescription: 'Medaglia ovale sobria pensata per il battesimo.',
    editorialNotes: 'Nota',
    highlights: ['Argento 925'],
    imageUrl: '/img/medaglia.jpg',
    imageAlt: 'Medaglietta argento',
    isExample: true,
  },
];

test('levenshteinDistance computes accurate edit distances', () => {
  assert.equal(levenshteinDistance('battesimo', 'batesimo'), 1);
  assert.equal(levenshteinDistance('rosario', 'rosario'), 0);
});

test('searchCatalog resolves Italian synonyms such as Madonna -> Vergine Maria', () => {
  const res = searchCatalog('medaglia madonna', SAMPLE_PRODUCTS, SAMPLE_CATEGORIES, SAMPLE_OCCASIONS);
  assert.equal(res.products.length, 1);
  assert.equal(res.products[0].id, 'p2');
});

test('searchCatalog tolerates common Italian typos such as batesimo and rosrio', () => {
  const resTypoBattesimo = searchCatalog('batesimo', SAMPLE_PRODUCTS, SAMPLE_CATEGORIES, SAMPLE_OCCASIONS);
  assert.equal(resTypoBattesimo.products.length, 1);
  assert.equal(resTypoBattesimo.products[0].id, 'p2');

  const resTypoRosario = searchCatalog('rosrio', SAMPLE_PRODUCTS, SAMPLE_CATEGORIES, SAMPLE_OCCASIONS);
  assert.equal(resTypoRosario.products.length, 1);
  assert.equal(resTypoRosario.products[0].id, 'p1');
});

test('filterProducts filters accurately by material and recipient', () => {
  const byMaterial = filterProducts(SAMPLE_PRODUCTS, {
    ...EMPTY_FILTERS,
    material: 'Argento 925',
  });
  assert.equal(byMaterial.length, 1);
  assert.equal(byMaterial[0].id, 'p2');

  const byRecipient = filterProducts(SAMPLE_PRODUCTS, {
    ...EMPTY_FILTERS,
    recipient: 'Uomo',
  });
  assert.equal(byRecipient.length, 1);
  assert.equal(byRecipient[0].id, 'p1');
});

test('searchCatalog returns empty results and helpful suggestions for unmatched typos', () => {
  const res = searchCatalog('rosarioxyz', SAMPLE_PRODUCTS, SAMPLE_CATEGORIES, SAMPLE_OCCASIONS);
  assert.equal(res.products.length, 0);
  assert.ok(res.suggestedTerms.includes('rosario'));
});
