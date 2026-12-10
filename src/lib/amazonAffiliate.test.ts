import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_AMAZON_TAG,
  validateAsin,
  buildAmazonAsinUrl,
  buildAmazonAffiliateUrl,
  isAllowedAmazonItalyUrl,
} from './amazonAffiliate';

test('validateAsin accepts valid 10-char alphanumeric ASINs and rejects malformed values', () => {
  assert.equal(validateAsin('B08N5WRWNW'), true);
  assert.equal(validateAsin('b08n5wrwnw'), true);
  assert.equal(validateAsin('8809912345'), true);
  assert.equal(validateAsin('B08SHORT'), false);
  assert.equal(validateAsin('B08-INVALID'), false);
  assert.equal(validateAsin(''), false);
});

test('buildAmazonAsinUrl always appends affiliate tag 280177-21', () => {
  const url = buildAmazonAsinUrl('b08n5wrwnw');
  assert.equal(url, `https://www.amazon.it/dp/B08N5WRWNW?tag=${DEFAULT_AMAZON_TAG}`);
  assert.throws(() => buildAmazonAsinUrl('INVALID'));
});

test('buildAmazonAffiliateUrl generates /dp/ URL for real verified ASIN', () => {
  const result = buildAmazonAffiliateUrl({
    asin: 'B09ABC1234',
    isExample: false,
  });
  assert.equal(result.mode, 'asin');
  assert.equal(result.url, 'https://www.amazon.it/dp/B09ABC1234?tag=280177-21');
  assert.equal(result.rel, 'sponsored noopener noreferrer');
  assert.equal(result.linkType, 'affiliate');
  assert.equal(result.destinationHost, 'www.amazon.it');
});

test('buildAmazonAffiliateUrl normalizes and replaces tag on existing amazon.it URLs without cloaking', () => {
  const result = buildAmazonAffiliateUrl({
    amazonUrl: 'http://amazon.it/dp/B09ABC1234?tag=wrong-21&ref=sr_1_1',
    isExample: false,
  });
  assert.equal(result.mode, 'amazon-url');
  const parsed = new URL(result.url);
  assert.equal(parsed.protocol, 'https:');
  assert.equal(parsed.hostname, 'www.amazon.it');
  assert.equal(parsed.searchParams.get('tag'), '280177-21');
  assert.equal(parsed.pathname, '/dp/B09ABC1234');
});

test('buildAmazonAffiliateUrl uses non-broken tagged search URL for example items', () => {
  const result = buildAmazonAffiliateUrl({
    asin: 'B00DEMO001',
    isExample: true,
    searchQuery: 'rosario legno ulivo italiano',
  });
  assert.equal(result.mode, 'example-search');
  assert.ok(result.url.startsWith('https://www.amazon.it/s?k='));
  assert.ok(result.url.includes('tag=280177-21'));
});

test('isAllowedAmazonItalyUrl rejects non-Amazon domains', () => {
  assert.equal(isAllowedAmazonItalyUrl('https://www.amazon.it/dp/B09ABC1234'), true);
  assert.equal(isAllowedAmazonItalyUrl('https://evil-amazon.it.example.com/dp/123'), false);
  assert.equal(isAllowedAmazonItalyUrl('javascript:alert(1)'), false);
});
