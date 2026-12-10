import type { Category, Occasion, Product } from '../types/catalog';
import { filterProducts, type ProductFilterState } from './filters';

const ITALIAN_SYNONYMS: Record<string, string[]> = {
  rosario: ['corona', 'coroncina', 'grani', 'decina', 'portarosario', 'preghiera'],
  corona: ['rosario', 'coroncina', 'grani'],
  croce: ['crocifisso', 'tau', 'pendente', 'collana'],
  crocifisso: ['croce', 'parete', 'gesu', 'legno'],
  medaglia: ['medaglietta', 'ciondolo', 'pendente', 'miracolosa', 'santo'],
  medaglietta: ['medaglia', 'ciondolo', 'pendente', 'battesimo'],
  madonna: ['maria', 'vergine', 'mariana', 'lourdes', 'fatima', 'miracolosa'],
  maria: ['madonna', 'vergine', 'mariana'],
  vergine: ['madonna', 'maria', 'mariana'],
  battesimo: ['neonato', 'bambino', 'madrina', 'padrino', 'nascita'],
  comunione: ['prima comunione', 'eucaristia', 'bambini', 'ragazzi'],
  cresima: ['confermazione', 'spirito', 'ragazzi', 'padrino', 'madrina'],
  matrimonio: ['nozze', 'sposi', 'coppia', 'famiglia', 'anniversario'],
  nozze: ['matrimonio', 'sposi', 'coppia', 'anniversario'],
  padrino: ['madrina', 'battesimo', 'cresima', 'ringraziamento'],
  madrina: ['padrino', 'battesimo', 'cresima', 'ringraziamento'],
  statua: ['statuetta', 'scultura', 'casa', 'comodino'],
  icona: ['quadro', 'immagine', 'stampa', 'tavola', 'sacra'],
  quadro: ['icona', 'immagine', 'stampa', 'parete'],
  immagine: ['icona', 'quadro', 'stampa', 'sacra'],
  candela: ['cero', 'lumino', 'cera', 'portacandele', 'preghiera'],
  lumino: ['candela', 'cero', 'preghiera'],
  gioiello: ['collana', 'bracciale', 'anello', 'ciondolo', 'argento'],
  bracciale: ['gioiello', 'decina', 'polso', 'regalo'],
  collana: ['croce', 'ciondolo', 'medaglietta', 'argento', 'gioiello'],
  pellegrinaggio: ['viaggio', 'custodia', 'portarosario', 'zaino', 'santuario'],
  regalo: ['idea regalo', 'dono', 'confezione', 'ricordo'],
  argento: ['925', 'metallo', 'gioiello', 'collana', 'medaglia'],
  legno: ['ulivo', 'noce', 'artigianale', 'naturale'],
};

const STOP_WORDS = new Set([
  'per',
  'con',
  'del',
  'della',
  'dello',
  'dei',
  'degli',
  'delle',
  'una',
  'uno',
  'gli',
  'nel',
  'nella',
  'sul',
  'sulla',
  'che',
  'da',
  'di',
  'in',
  'il',
  'la',
  'le',
  'lo',
  'un',
  'al',
  'alla',
]);

const MAX_QUERY_LENGTH = 120;
const MAX_TOKENS = 10;
const MAX_TOKEN_LENGTH = 40;

export function normalizeItalianText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeItalian(input: string): string[] {
  return normalizeItalianText(input.slice(0, MAX_QUERY_LENGTH))
    .split(' ')
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token))
    .slice(0, MAX_TOKENS)
    .map((token) => token.slice(0, MAX_TOKEN_LENGTH));
}

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }

  return prev[b.length];
}

function getAllowedTypoDistance(tokenLength: number): number {
  if (tokenLength <= 4) return 0;
  if (tokenLength <= 7) return 1;
  return 2;
}

function expandSynonyms(token: string): string[] {
  const expanded = new Set<string>([token]);
  const direct = ITALIAN_SYNONYMS[token];
  if (direct) {
    for (const s of direct) expanded.add(normalizeItalianText(s));
  }
  // Fuzzy synonym key lookup for common Italian typos (e.g. "batesimo" -> "battesimo")
  const maxDist = getAllowedTypoDistance(token.length);
  if (maxDist > 0) {
    for (const key of Object.keys(ITALIAN_SYNONYMS)) {
      if (Math.abs(key.length - token.length) <= maxDist && levenshteinDistance(token, key) <= maxDist) {
        expanded.add(key);
        for (const s of ITALIAN_SYNONYMS[key]) {
          expanded.add(normalizeItalianText(s));
        }
      }
    }
  }
  return Array.from(expanded);
}

export interface SearchResult {
  products: Product[];
  matchedCategories: Category[];
  matchedOccasions: Occasion[];
  suggestedTerms: string[];
}

function scoreProduct(
  product: Product,
  queryTokens: string[],
  categoryMap: Map<string, Category>,
  occasionMap: Map<string, Occasion>
): number {
  const catName = categoryMap.get(product.category)?.name ?? product.category;
  const occasionNames = product.occasions
    .map((slug) => occasionMap.get(slug)?.name ?? slug)
    .join(' ');

  const titleNorm = normalizeItalianText(product.title);
  const titleWords = titleNorm.split(' ');
  const searchableFields = normalizeItalianText(
    [
      product.title,
      catName,
      product.subcategory,
      occasionNames,
      product.devotion ?? '',
      product.material ?? '',
      product.style ?? '',
      (product.recipient ?? []).join(' '),
      product.giftIdea ? 'idea regalo dono' : '',
      product.shortDescription,
      product.highlights.join(' '),
    ].join(' ')
  );
  const fieldWords = searchableFields.split(' ');

  let totalScore = 0;
  let matchedTokenCount = 0;

  for (const token of queryTokens) {
    let tokenBest = 0;

    // Exact or prefix match in title
    if (titleNorm.includes(token)) {
      tokenBest = Math.max(tokenBest, 12);
    } else if (searchableFields.includes(token)) {
      tokenBest = Math.max(tokenBest, 8);
    }

    // Synonym match
    if (tokenBest === 0) {
      const synonyms = expandSynonyms(token);
      for (const syn of synonyms) {
        if (syn === token) continue;
        if (titleNorm.includes(syn)) {
          tokenBest = Math.max(tokenBest, 7);
          break;
        }
        if (searchableFields.includes(syn)) {
          tokenBest = Math.max(tokenBest, 5);
        }
      }
    }

    // Typo tolerance against individual indexed words
    if (tokenBest === 0) {
      const maxDist = getAllowedTypoDistance(token.length);
      if (maxDist > 0) {
        for (const word of titleWords) {
          if (Math.abs(word.length - token.length) <= maxDist && levenshteinDistance(token, word) <= maxDist) {
            tokenBest = Math.max(tokenBest, 6);
            break;
          }
        }
        if (tokenBest === 0) {
          for (const word of fieldWords) {
            if (Math.abs(word.length - token.length) <= maxDist && levenshteinDistance(token, word) <= maxDist) {
              tokenBest = Math.max(tokenBest, 4);
              break;
            }
          }
        }
      }
    }

    if (tokenBest > 0) {
      matchedTokenCount++;
      totalScore += tokenBest;
    }
  }

  // Require at least half of query tokens (rounded up) to match to avoid noisy unrelated results
  const requiredMatches = Math.ceil(queryTokens.length * 0.6);
  if (matchedTokenCount < requiredMatches) {
    return 0;
  }

  if (matchedTokenCount === queryTokens.length) {
    totalScore += 5;
  }

  return totalScore;
}

export function searchCatalog(
  query: string,
  products: Product[],
  categories: Category[],
  occasions: Occasion[],
  filters?: ProductFilterState
): SearchResult {
  const filteredPool = filters ? filterProducts(products, filters) : products;
  const queryTokens = tokenizeItalian(query);

  const categoryMap = new Map(categories.map((c) => [c.slug, c]));
  const occasionMap = new Map(occasions.map((o) => [o.slug, o]));

  if (queryTokens.length === 0) {
    return {
      products: filteredPool,
      matchedCategories: [],
      matchedOccasions: [],
      suggestedTerms: [],
    };
  }

  const scoredProducts = filteredPool
    .map((product) => ({
      product,
      score: scoreProduct(product, queryTokens, categoryMap, occasionMap),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.title.localeCompare(b.product.title, 'it'))
    .map((entry) => entry.product);

  const matchedCategories = categories.filter((cat) => {
    const haystack = normalizeItalianText(`${cat.name} ${cat.subcategories.join(' ')} ${cat.description}`);
    return queryTokens.some((token) =>
      expandSynonyms(token).some((variant) => haystack.includes(variant))
    );
  });

  const matchedOccasions = occasions.filter((occ) => {
    const haystack = normalizeItalianText(`${occ.name} ${occ.h1} ${occ.summary}`);
    return queryTokens.some((token) =>
      expandSynonyms(token).some((variant) => haystack.includes(variant))
    );
  });

  // Suggest closest dictionary terms when results are empty
  const suggestedTerms: string[] = [];
  if (scoredProducts.length === 0) {
    const vocab = Object.keys(ITALIAN_SYNONYMS);
    for (const token of queryTokens) {
      let bestTerm = '';
      let bestDist = Infinity;
      for (const word of vocab) {
        const d = levenshteinDistance(token, word);
        if (d < bestDist && d <= 3) {
          bestDist = d;
          bestTerm = word;
        }
      }
      if (bestTerm && !suggestedTerms.includes(bestTerm)) {
        suggestedTerms.push(bestTerm);
      }
    }
  }

  return {
    products: scoredProducts,
    matchedCategories: matchedCategories.slice(0, 4),
    matchedOccasions: matchedOccasions.slice(0, 4),
    suggestedTerms,
  };
}
