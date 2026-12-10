import type { Product } from '../types/catalog';

export interface ProductFilterState {
  category: string;
  occasion: string;
  recipient: string;
  material: string;
  style: string;
  onlyGiftIdeas: boolean;
}

export const EMPTY_FILTERS: ProductFilterState = {
  category: '',
  occasion: '',
  recipient: '',
  material: '',
  style: '',
  onlyGiftIdeas: false,
};

export interface FilterFacets {
  materials: string[];
  recipients: string[];
  styles: string[];
}

export function extractFilterFacets(products: Product[]): FilterFacets {
  const materials = new Set<string>();
  const recipients = new Set<string>();
  const styles = new Set<string>();

  for (const product of products) {
    if (product.material) materials.add(product.material);
    if (product.style) styles.add(product.style);
    if (product.recipient) {
      for (const r of product.recipient) {
        recipients.add(r);
      }
    }
  }

  return {
    materials: Array.from(materials).sort((a, b) => a.localeCompare(b, 'it')),
    recipients: Array.from(recipients).sort((a, b) => a.localeCompare(b, 'it')),
    styles: Array.from(styles).sort((a, b) => a.localeCompare(b, 'it')),
  };
}

export function filterProducts(products: Product[], filters: ProductFilterState): Product[] {
  return products.filter((product) => {
    if (filters.category && product.category !== filters.category) {
      return false;
    }
    if (filters.occasion && !product.occasions.includes(filters.occasion)) {
      return false;
    }
    if (filters.recipient && !(product.recipient ?? []).includes(filters.recipient)) {
      return false;
    }
    if (filters.material && product.material !== filters.material) {
      return false;
    }
    if (filters.style && product.style !== filters.style) {
      return false;
    }
    if (filters.onlyGiftIdeas && !product.giftIdea) {
      return false;
    }
    return true;
  });
}

export function countActiveFilters(filters: ProductFilterState): number {
  let count = 0;
  if (filters.category) count++;
  if (filters.occasion) count++;
  if (filters.recipient) count++;
  if (filters.material) count++;
  if (filters.style) count++;
  if (filters.onlyGiftIdeas) count++;
  return count;
}
