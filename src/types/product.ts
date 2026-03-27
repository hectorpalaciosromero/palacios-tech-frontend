export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  shortDescription: string;
  longDescription: string;
  specs: ProductSpec[];
  images: string[];
  badge?: ProductBadge;
  isFeatured: boolean;
  popularity: number;
  tags?: string[];
}

export type ProductCategory =
  | 'laptops'
  | 'smartphones'
  | 'tablets'
  | 'headphones'
  | 'keyboards'
  | 'mice'
  | 'monitors'
  | 'smartwatches'
  | 'gaming';

export type ProductBadge = 'new' | 'sale' | 'bestseller' | 'limited';

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  description: string;
  icon: string;
  productCount: number;
  image: string;
}
