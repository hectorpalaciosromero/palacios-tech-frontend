import { useState, useEffect, useMemo } from 'react';
import { products } from '@/data';
import type { Product, FilterState, SortOption, ProductCategory } from '@/types';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  categories: [],
  brands: [],
  priceRange: [0, 15000],
  sortBy: 'popular',
};

export function useProductFilters(initialFilters?: Partial<FilterState>) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleCategory = (category: ProductCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const toggleBrand = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const resetFilters = () => setFilters({ ...DEFAULT_FILTERS, ...initialFilters });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Ejecuta la cascada de filtrado en orden de prioridad semántica
    if (filters.search) {
      const query = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.tags?.some((t) => t.toLowerCase().includes(query)),
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1],
    );

    result = sortProducts(result, filters.sortBy);

    return result;
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    count += filters.categories.length;
    count += filters.brands.length;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 15000) count++;
    return count;
  }, [filters]);

  return {
    filters,
    filteredProducts,
    activeFilterCount,
    updateFilter,
    toggleCategory,
    toggleBrand,
    resetFilters,
    setFilters,
  };
}

function sortProducts(list: Product[], sortBy: SortOption): Product[] {
  switch (sortBy) {
    case 'popular':
      return list.sort((a, b) => b.popularity - a.popularity);
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return list.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
    default:
      return list;
  }
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
