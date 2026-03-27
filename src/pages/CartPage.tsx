import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCartStore, useAuthStore, useOrdersStore } from '@/store';
import { getProductById } from '@/data';
import { formatPrice } from '@/utils';
import { Button, QuantitySelector, EmptyState } from '@/components/ui';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const { addOrder } = useOrdersStore();

  const cartProducts = items
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean) as (ReturnType<typeof getProductById> & { quantity: number })[];

  const subtotal = cartProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const shipping = subtotal >= 299 ? 0 : 25;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (isAuthenticated && user) {
      const orderId = `PT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      addOrder({
        id: orderId,
        userId: user.id,
        date: new Date().toISOString(),
        items: cartProducts.map(p => ({
          productId: p.id,
          quantity: p.quantity,
          price: p.price,
          name: p.name,
          brand: p.brand,
          category: p.category,
          slug: p.slug
        })),
        subtotal,
        shipping,
        total,
        status: 'Procesando'
      });
      clearCart();
      navigate('/checkout/success', { state: { orderId } });
    } else {
      navigate('/login?redirect=/cart');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <EmptyState type="cart" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Carrito de compras
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {items.length} {items.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:text-red-600 font-medium cursor-pointer"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartProducts.map((product, index) => {
            const emojiMap: Record<string, string> = {
              laptops: '💻', smartphones: '📱', tablets: '📟', headphones: '🎧',
              keyboards: '⌨️', mice: '🖱️', monitors: '🖥️', smartwatches: '⌚', gaming: '🎮',
            };

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex gap-4 sm:gap-6 p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
              >
                {/* Image */}
                <Link
                  to={`/product/${product.slug}`}
                  className="w-20 h-20 sm:w-28 sm:h-28 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center shrink-0"
                >
                  {product.images && product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-contain p-2 bg-white rounded-xl" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                  ) : (
                    <span className="text-3xl sm:text-4xl opacity-50">
                      {emojiMap[product.category] || '📦'}
                    </span>
                  )}
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium uppercase">
                        {product.brand}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-indigo-600 transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors cursor-pointer shrink-0"
                      aria-label="Eliminar del carrito"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-end justify-between mt-3 sm:mt-4">
                    <QuantitySelector
                      quantity={product.quantity}
                      maxQuantity={product.stock}
                      onChange={(q) => updateQuantity(product.id, q)}
                      size="sm"
                    />
                    <div className="text-right">
                      <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {formatPrice(product.price * product.quantity)}
                      </p>
                      {product.quantity > 1 && (
                        <p className="text-xs text-slate-400">
                          {formatPrice(product.price)} c/u
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
              Resumen del pedido
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="text-slate-900 dark:text-white font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Envío</span>
                <span className={shipping === 0 ? 'text-emerald-600 font-medium' : 'text-slate-900 dark:text-white font-medium'}>
                  {shipping === 0 ? 'Gratis' : formatPrice(shipping)}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-slate-400">
                  Envío gratis en compras mayores a S/ 299
                </p>
              )}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mb-6">
              <div className="flex justify-between">
                <span className="text-base font-semibold text-slate-900 dark:text-white">Total</span>
                <span className="text-xl font-bold text-slate-900 dark:text-white">{formatPrice(total)}</span>
              </div>
            </div>

            <Button fullWidth size="lg" onClick={handleCheckout}>
              <ShoppingBag size={18} />
              Proceder al pago
            </Button>

            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium"
            >
              Seguir comprando <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
