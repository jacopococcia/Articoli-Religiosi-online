import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRssXml, escapeXml, toRfc822Date } from './rss';
import { GUIDES } from '../data/guides';
import { PRODUCTS } from '../data/products';

test('escapeXml escapes all XML reserved entities', () => {
  assert.equal(
    escapeXml(`Croce & Rosario <"argento"> '925'`),
    'Croce &amp; Rosario &lt;&quot;argento&quot;&gt; &apos;925&apos;'
  );
});

test('toRfc822Date formats ISO dates as valid RFC 822 UTC strings', () => {
  assert.equal(toRfc822Date('2026-12-05'), 'Sat, 05 Dec 2026 09:00:00 GMT');
});

test('buildRssXml generates valid RSS 2.0 feed with all guides and products and zero private emails', () => {
  const xml = buildRssXml({
    siteName: 'Articoli Sacri online',
    siteUrl: 'https://www.articolisacri.online',
    description: 'Guida editoriale italiana dedicata agli oggetti sacri su Amazon.it.',
    guides: GUIDES,
    products: PRODUCTS,
  });

  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<rss version="2.0"'));
  assert.ok(
    xml.includes(
      '<atom:link href="https://www.articolisacri.online/rss.xml" rel="self" type="application/rss+xml" />'
    )
  );
  assert.ok(xml.includes('<language>it-IT</language>'));

  const itemCount = (xml.match(/<item>/g) || []).length;
  assert.equal(itemCount, GUIDES.length + PRODUCTS.length);
  assert.ok(xml.includes('type="image/webp"'));
  assert.ok(!xml.includes('close2me'), 'private email must never appear in RSS feed');
});
