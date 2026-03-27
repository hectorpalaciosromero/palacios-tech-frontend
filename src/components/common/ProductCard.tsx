import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import type { Product } from '@/types';
import { ProductBadgeLabel, Rating } from '@/components/ui';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice } from '@/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(
      isInWishlist ? `${product.name} eliminado de favoritos` : `${product.name} agregado a favoritos`,
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link
        to={`/product/${product.slug}`}
        className="group block bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
      >
        {/* Image */}
        <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
                {product.category === 'laptops' && '💻'}
                {product.category === 'smartphones' && '📱'}
                {product.category === 'tablets' && '📟'}
                {product.category === 'headphones' && '🎧'}
                {product.category === 'keyboards' && '⌨️'}
                {product.category === 'mice' && '🖱️'}
                {product.category === 'monitors' && '🖥️'}
                {product.category === 'smartwatches' && '⌚'}
                {product.category === 'gaming' && '🎮'}
              </div>
            </div>
          {product.images && product.images.length > 0 && (
            <img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-contain p-6 bg-white transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          )}

          {/* Actions overlay */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <button
              onClick={handleToggleWishlist}
              className={clsx(
                'w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer',
                isInWishlist
                  ? 'bg-rose-500 text-white'
                  : 'bg-white/90 dark:bg-slate-700/90 text-slate-600 dark:text-slate-300 hover:bg-rose-500 hover:text-white',
              )}
              aria-label={isInWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            >
              <Heart size={16} className={clsx(isInWishlist && 'fill-current')} />
            </button>
            <button
              onClick={handleAddToCart}
              className="w-9 h-9 rounded-full bg-white/90 dark:bg-slate-700/90 text-slate-600 dark:text-slate-300 flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-all cursor-pointer"
              aria-label="Agregar al carrito"
            >
              <ShoppingCart size={16} />
            </button>
            <Link
              to={`/product/${product.slug}`}
              className="w-9 h-9 rounded-full bg-white/90 dark:bg-slate-700/90 text-slate-600 dark:text-slate-300 flex items-center justify-center shadow-lg hover:bg-indigo-600 hover:text-white transition-all"
              aria-label="Ver detalle"
            >
              <Eye size={16} />
            </Link>
          </div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <ProductBadgeLabel badge={product.badge} />
            </div>
          )}

          {/* Discount */}
          {product.discount && (
            <div className="absolute bottom-3 left-3">
              <span className="bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
                -{product.discount}%
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
            {product.brand}
          </p>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mb-3">
            {product.shortDescription}
          </p>

          <Rating value={product.rating} reviewCount={product.reviewCount} />

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
            <div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="block text-xs text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {product.stock <= 5 && product.stock > 0 && (
              <span className="text-[10px] font-medium text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400 px-2 py-0.5 rounded-full">
                ¡Últimas {product.stock}!
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
