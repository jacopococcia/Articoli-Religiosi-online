import type { SpiritualThought } from '../data/spiritualThoughts';

export interface PickSpiritualThoughtOptions {
  excludeId?: string;
  random?: () => number;
}

/**
 * Pure random selector for spiritual thoughts.
 * Excludes the immediately previous item when more than one option exists so
 * navigating between product pages always brings a fresh figure and reflection.
 */
export function pickRandomSpiritualThought(
  items: readonly SpiritualThought[],
  options: PickSpiritualThoughtOptions = {}
): SpiritualThought | null {
  if (items.length === 0) return null;
  if (items.length === 1) return items[0];

  const { excludeId, random = Math.random } = options;
  const pool = excludeId ? items.filter((item) => item.id !== excludeId) : items;
  const candidates = pool.length > 0 ? pool : items;

  const raw = random();
  const normalized = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.9999999) : 0;
  const index = Math.floor(normalized * candidates.length);
  return candidates[index] ?? candidates[0];
}

let lastShownThoughtId: string | undefined;

export function pickNextProductSpiritualThought(
  items: readonly SpiritualThought[],
  random?: () => number
): SpiritualThought | null {
  const chosen = pickRandomSpiritualThought(items, {
    excludeId: lastShownThoughtId,
    random,
  });
  if (chosen) {
    lastShownThoughtId = chosen.id;
  }
  return chosen;
}

export function resetLastShownThoughtId(): void {
  lastShownThoughtId = undefined;
}
