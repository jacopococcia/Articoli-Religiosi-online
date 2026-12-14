import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SPIRITUAL_THOUGHTS } from '../data/spiritualThoughts';
import {
  pickNextProductSpiritualThought,
  pickRandomSpiritualThought,
  resetLastShownThoughtId,
} from './spiritualThoughtPicker';

test('SPIRITUAL_THOUGHTS contains at least 30 distinct saints and popes with existing artwork and authentic quotes', () => {
  assert.ok(
    SPIRITUAL_THOUGHTS.length >= 30,
    `expected at least 30 entries, got ${SPIRITUAL_THOUGHTS.length}`
  );
  const ids = new Set<string>();
  const authors = new Set<string>();
  const images = new Set<string>();

  for (const item of SPIRITUAL_THOUGHTS) {
    assert.ok(item.id.length > 0);
    assert.ok(!ids.has(item.id), `duplicate id ${item.id}`);
    ids.add(item.id);

    assert.ok(!authors.has(item.author), `duplicate author ${item.author}`);
    authors.add(item.author);

    assert.ok(!images.has(item.imageUrl), `duplicate imageUrl ${item.imageUrl}`);
    images.add(item.imageUrl);

    assert.ok(item.quote.length > 20, `quote too short for ${item.id}`);
    assert.ok(
      item.imageUrl.endsWith('.webp') || item.imageUrl.endsWith('.svg'),
      `expected WebP or SVG artwork for ${item.id}`
    );
    assert.ok(item.imageAlt.length > 15);

    const diskPath = item.imageUrl.startsWith('/illustrations/')
      ? path.resolve('public', item.imageUrl.slice(1))
      : path.resolve(item.imageUrl.slice(1));
    assert.ok(fs.existsSync(diskPath), `missing artwork file on disk: ${diskPath}`);
  }
});

test('pickRandomSpiritualThought selects deterministically from injected random values and respects bounds', () => {
  const first = pickRandomSpiritualThought(SPIRITUAL_THOUGHTS, { random: () => 0 });
  const last = pickRandomSpiritualThought(SPIRITUAL_THOUGHTS, { random: () => 0.999 });
  const clamped = pickRandomSpiritualThought(SPIRITUAL_THOUGHTS, { random: () => 1.5 });

  assert.equal(first?.id, SPIRITUAL_THOUGHTS[0].id);
  assert.equal(last?.id, SPIRITUAL_THOUGHTS[SPIRITUAL_THOUGHTS.length - 1].id);
  assert.equal(clamped?.id, SPIRITUAL_THOUGHTS[SPIRITUAL_THOUGHTS.length - 1].id);
});

test('pickRandomSpiritualThought excludes the previously shown item when possible', () => {
  const excluded = SPIRITUAL_THOUGHTS[0].id;
  for (const r of [0, 0.25, 0.5, 0.75, 0.99]) {
    const picked = pickRandomSpiritualThought(SPIRITUAL_THOUGHTS, {
      excludeId: excluded,
      random: () => r,
    });
    assert.ok(picked);
    assert.notEqual(picked.id, excluded);
  }
});

test('pickNextProductSpiritualThought avoids repeating the same figure back-to-back across product views', () => {
  resetLastShownThoughtId();
  const first = pickNextProductSpiritualThought(SPIRITUAL_THOUGHTS, () => 0);
  const second = pickNextProductSpiritualThought(SPIRITUAL_THOUGHTS, () => 0);

  assert.ok(first && second);
  assert.notEqual(first.id, second.id);
});
