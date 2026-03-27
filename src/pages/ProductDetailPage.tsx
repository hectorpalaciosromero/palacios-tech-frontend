import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, ChevronRight, Package, Shield, Truck, RotateCcw } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { getProductBySlug, getProductsByCategory } from '@/data';
import { useCartStore, useWishlistStore } from '@/store';
import { formatPrice } from '@/utils';
import { Button, Rating, QuantitySelector, ProductBadgeLabel, Badge } from '@/components/ui';
import { ProductGrid, SectionHeader } from '@/components/common';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs'>('description');
  const addToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product?.id || ''));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Producto no encontrado</h1>
        <p className="text-slate-500 mb-8">El producto que buscas no existe o fue removido.</p>
        <Link to="/shop">
          <Button>Volver a la tienda</Button>
        </Link>
      </div>
    );
  }

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    toast.success(`${product.name} (x${quantity}) agregado al carrito`);
    setQuantity(1);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    toast.success(
      isInWishlist
        ? `${product.name} eliminado de favoritos`
        : `${product.name} agregado a favoritos`,
    );
  };

  const emojiMap: Record<string, string> = {
    laptops: '💻', smartphones: '📱', tablets: '📟', headphones: '🎧',
    keyboards: '⌨️', mice: '🖱️', monitors: '🖥️', smartwatches: '⌚', gaming: '🎮',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-indigo-600 transition-colors">Inicio</Link>
        <ChevronRight size={14} />
        <Link to="/shop" className="hover:text-indigo-600 transition-colors">Tienda</Link>
        <ChevronRight size={14} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-indigo-600 transition-colors capitalize">
          {product.category}
        </Link>
        <ChevronRight size={14} />
        <span className="text-slate-700 dark:text-slate-300 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Product Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-3xl aspect-square flex items-center justify-center relative overflow-hidden">
            <span className="text-[120px] sm:text-[180px] opacity-20">
              {emojiMap[product.category] || '📦'}
            </span>
            {product.images && product.images.length > 0 && (
              <img
                src={product.images[0]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-contain p-8 sm:p-12 bg-white rounded-3xl"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            )}
            {product.badge && (
              <div className="absolute top-4 left-4">
                <ProductBadgeLabel badge={product.badge} />
              </div>
            )}
            {product.discount && (
              <div className="absolute top-4 right-4">
                <span className="bg-rose-500 text-white text-sm font-bold px-3 py-1.5 rounded-xl shadow">
                  -{product.discount}%
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">
            {product.brand}
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-4">
            <Rating value={product.rating} reviewCount={product.reviewCount} size="md" />
            <Badge variant={product.stock > 5 ? 'stock' : product.stock > 0 ? 'new' : 'out-of-stock'}>
              {product.stock > 5 ? 'En stock' : product.stock > 0 ? `Solo ${product.stock} disponibles` : 'Agotado'}
            </Badge>
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {product.shortDescription}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-slate-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {product.discount && (
              <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-lg">
                Ahorras {formatPrice(product.originalPrice! - product.price)}
              </span>
            )}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <QuantitySelector
              quantity={quantity}
              maxQuantity={product.stock}
              onChange={setQuantity}
            />
            <Button
              size="lg"
              fullWidth
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1"
            >
              <ShoppingCart size={18} />
              Agregar al carrito
            </Button>
            <button
              onClick={handleToggleWishlist}
              className={clsx(
                'w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 cursor-pointer',
                isInWishlist
                  ? 'bg-rose-50 border-rose-300 text-rose-500 dark:bg-rose-950 dark:border-rose-700'
                  : 'border-slate-300 dark:border-slate-600 text-slate-400 hover:border-rose-300 hover:text-rose-500',
              )}
              aria-label={isInWishlist ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            >
              <Heart size={20} className={clsx(isInWishlist && 'fill-current')} />
            </button>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {[
              { icon: Truck, text: 'Envío gratis' },
              { icon: Shield, text: 'Garantía oficial' },
              { icon: Package, text: 'Producto original' },
              { icon: RotateCcw, text: 'Devolución 30 días' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Icon size={16} className="text-indigo-500" />
                {text}
              </div>
            ))}
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Tabs: Description / Specs */}
      <div className="mb-16">
        <div className="flex gap-1 border-b border-slate-200 dark:border-slate-700 mb-8">
          {(['description', 'specs'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={clsx(
                'px-6 py-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer',
                activeTab === tab
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700',
              )}
            >
              {tab === 'description' ? 'Descripción' : 'Especificaciones'}
            </button>
          ))}
        </div>

        {activeTab === 'description' ? (
          <div className="prose prose-slate dark:prose-invert max-w-3xl">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {product.longDescription}
            </p>
          </div>
        ) : (
          <div className="max-w-2xl">
            <div className="grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-700">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between py-3">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{spec.label}</span>
                  <span className="text-sm text-slate-900 dark:text-white font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <SectionHeader
            title="Productos relacionados"
            subtitle="También te puede interesar"
            align="left"
          />
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}
    </div>
  );
}
