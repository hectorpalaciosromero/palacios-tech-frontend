import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User as UserIcon, Package, LogOut, MapPin } from 'lucide-react';
import { useAuthStore, useOrdersStore } from '@/store';
import { Button } from '@/components/ui';
import { formatPrice } from '@/utils';
import type { OrderStatus } from '@/store/orders.store';
import clsx from 'clsx';

const statusColors: Record<OrderStatus, { bg: string; text: string; dot: string }> = {
  'Procesando': { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
  'Enviado': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', dot: 'bg-blue-500' },
  'Entregado': { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  'Cancelado': { bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-700 dark:text-rose-400', dot: 'bg-rose-500' },
};

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getUserOrders } = useOrdersStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/account');
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const userOrders = getUserOrders(user.id);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getEmoji = (category: string) => {
    const map: Record<string, string> = {
      laptops: '💻', smartphones: '📱', tablets: '📟', headphones: '🎧',
      keyboards: '⌨️', mice: '🖱️', monitors: '🖥️', smartwatches: '⌚', gaming: '🎮',
    };
    return map[category] || '📦';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-80 shrink-0">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sticky top-24"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-indigo-500/30">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white line-clamp-1">{user.name}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-2 mb-8">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-xl font-medium transition-colors">
                <Package size={20} />
                Mis Pedidos
              </button>
              <button disabled className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl font-medium transition-colors opacity-50 cursor-not-allowed">
                <UserIcon size={20} />
                Editar Perfil <span className="text-[10px] ml-auto uppercase tracking-wider font-bold text-slate-400">Pronto</span>
              </button>
              <button disabled className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl font-medium transition-colors opacity-50 cursor-not-allowed">
                <MapPin size={20} />
                Direcciones <span className="text-[10px] ml-auto uppercase tracking-wider font-bold text-slate-400">Pronto</span>
              </button>
            </nav>

            <Button variant="outline" fullWidth onClick={handleLogout} className="!text-rose-500 !border-rose-200 hover:!bg-rose-50 dark:!border-rose-900/50 dark:hover:!bg-rose-900/20">
              <LogOut size={18} />
              Cerrar sesión
            </Button>
          </motion.div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Historial de pedidos
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mb-8">
              Consulta el estado de tus compras recientes y detalles de los pedidos.
            </p>

            {userOrders.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Aún no tienes pedidos</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-sm mx-auto">
                  Explora nuestra tienda y encuentra los mejores productos tecnológicos.
                </p>
                <Link to="/shop">
                  <Button>Ir a la tienda</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {userOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                    {/* Order Header */}
                    <div className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Nº de orden</p>
                          <p className="font-medium text-slate-900 dark:text-white line-clamp-1">{order.id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Fecha</p>
                          <p className="font-medium text-slate-900 dark:text-white">
                            {new Date(order.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Total</p>
                          <p className="font-medium text-indigo-600 dark:text-indigo-400">{formatPrice(order.total)}</p>
                        </div>
                      </div>
                      
                      <div className={clsx('px-3 py-1.5 rounded-full flex items-center gap-2 text-sm font-semibold max-w-max', statusColors[order.status].bg, statusColors[order.status].text)}>
                        <span className={clsx('w-2 h-2 rounded-full', statusColors[order.status].dot)}></span>
                        {order.status}
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-4 sm:p-6">
                      <div className="space-y-4">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-700/50 pb-4 last:border-0 last:pb-0">
                            <div className="relative w-16 h-16 bg-white dark:bg-white rounded-xl flex items-center justify-center shrink-0 overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
                              <img src={`https://tse2.mm.bing.net/th?q=${encodeURIComponent(item.name + ' ' + item.brand)}&w=200&h=200&c=7&rs=1&p=0`} alt={item.name} className="absolute inset-0 w-full h-full object-contain p-1.5 z-10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                              <span className="text-2xl text-slate-300 absolute -z-10">{getEmoji(item.category)}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-1">{item.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{item.brand} · Cantidad: {item.quantity}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-sm font-bold text-slate-900 dark:text-white">{formatPrice(item.price * item.quantity)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
