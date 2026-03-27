import { useWishlistStore } from '@/store';
import { getProductById } from '@/data';
import { ProductGrid } from '@/components/common';
import { EmptyState } from '@/components/ui';

export default function WishlistPage() {
  const { items } = useWishlistStore();

  const wishlistProducts = items
    .map((id) => getProductById(id))
    .filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Mis favoritos
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {wishlistProducts.length} {wishlistProducts.length === 1 ? 'producto guardado' : 'productos guardados'}
        </p>
      </div>

      {wishlistProducts.length > 0 ? (
        <ProductGrid products={wishlistProducts} />
      ) : (
        <EmptyState type="wishlist" />
      )}
    </div>
  );
}
