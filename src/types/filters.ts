import type { ProductCategory } from './product';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export interface FilterState {
  search: string;
  categories: ProductCategory[];
  brands: string[];
  priceRange: [number, number];
  sortBy: SortOption;
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Más populares' },
  { value: 'price-asc', label: 'Precio: menor a mayor' },
  { value: 'price-desc', label: 'Precio: mayor a menor' },
  { value: 'rating', label: 'Mejor valorados' },
  { value: 'newest', label: 'Más recientes' },
];
