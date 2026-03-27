import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { useCartStore, useWishlistStore, useAuthStore } from '@/store';
import { categories } from '@/data';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Tienda', href: '/shop' },
  { label: 'Categorías', href: '#', hasDropdown: true },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const cartItemCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCategoriesOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-center py-2 text-xs sm:text-sm font-medium tracking-wide">
        🚀 Envío gratis en compras mayores a S/ 299 · Garantía extendida en todos los productos
      </div>

      {/* Main Navbar */}
      <header
        className={clsx(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50'
            : 'bg-white dark:bg-slate-900',
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow">
                <span className="text-white font-black text-sm">PT</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  PALACIOS
                </span>
                <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tight ml-1">
                  TECH
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.label} className="relative">
                  {link.hasDropdown ? (
                    <button
                      onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                      className={clsx(
                        'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer',
                        'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-indigo-950',
                      )}
                    >
                      {link.label}
                      <ChevronDown size={14} className={clsx('transition-transform', isCategoriesOpen && 'rotate-180')} />
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      className={clsx(
                        'px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                        location.pathname === link.href
                          ? 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950'
                          : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 dark:hover:bg-indigo-950',
                      )}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search toggle */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors cursor-pointer"
                aria-label="Buscar"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
                aria-label="Favoritos"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
                aria-label="Carrito"
              >
                <ShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                )}
              </Link>

              {/* User */}
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors"
                aria-label="Mi cuenta"
              >
                <User size={20} />
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-300 transition-colors cursor-pointer"
                aria-label="Menú"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Search bar overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto px-4 py-4">
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar productos, marcas, categorías..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white placeholder:text-slate-400"
                    autoFocus
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories dropdown */}
        <AnimatePresence>
          {isCategoriesOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden lg:block border-t border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      onClick={() => setIsCategoriesOpen(false)}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors group"
                    >
                      <div className="relative w-12 h-12 bg-white dark:bg-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform overflow-hidden shadow-sm">
                        <img 
                          src={cat.image} 
                          alt={cat.name} 
                          className="absolute inset-0 w-full h-full object-contain p-1.5 z-10" 
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <span className="text-indigo-600/30 dark:text-indigo-400/30 text-lg absolute -z-10">
                          {cat.icon === 'Laptop' && '💻'}
                          {cat.icon === 'Smartphone' && '📱'}
                          {cat.icon === 'Tablet' && '📟'}
                          {cat.icon === 'Headphones' && '🎧'}
                          {cat.icon === 'Keyboard' && '⌨️'}
                          {cat.icon === 'Mouse' && '🖱️'}
                          {cat.icon === 'Monitor' && '🖥️'}
                          {cat.icon === 'Watch' && '⌚'}
                          {cat.icon === 'Gamepad2' && '🎮'}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300 text-center">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-slate-900 z-50 shadow-2xl lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-lg font-bold text-slate-900 dark:text-white">Menú</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X size={20} className="text-slate-600 dark:text-slate-300" />
                  </button>
                </div>

                <div className="space-y-1 mb-8">
                  <Link
                    to="/"
                    className="block px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
                  >
                    Inicio
                  </Link>
                  <Link
                    to="/shop"
                    className="block px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
                  >
                    Tienda
                  </Link>
                </div>

                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-4">
                  Categorías
                </h3>
                <div className="space-y-1 mb-8">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.id}`}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
                    >
                      <div className="relative w-6 h-6 bg-white dark:bg-white rounded flex items-center justify-center shadow-sm overflow-hidden shrink-0">
                        <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-contain p-0.5 z-10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        <span className="text-[10px] text-slate-300 absolute -z-10">
                          {cat.icon === 'Laptop' && '💻'}
                          {cat.icon === 'Smartphone' && '📱'}
                          {cat.icon === 'Tablet' && '📟'}
                          {cat.icon === 'Headphones' && '🎧'}
                          {cat.icon === 'Keyboard' && '⌨️'}
                          {cat.icon === 'Mouse' && '🖱️'}
                          {cat.icon === 'Monitor' && '🖥️'}
                          {cat.icon === 'Watch' && '⌚'}
                          {cat.icon === 'Gamepad2' && '🎮'}
                        </span>
                      </div>
                      {cat.name}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-slate-200 dark:border-slate-700 pt-6 space-y-1">
                  <Link
                    to="/wishlist"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl"
                  >
                    <Heart size={18} /> Favoritos
                    {wishlistCount > 0 && (
                      <span className="ml-auto bg-rose-100 text-rose-600 text-xs font-bold px-2 py-0.5 rounded-full">
                        {wishlistCount}
                      </span>
                    )}
                  </Link>
                  <Link
                    to="/cart"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl"
                  >
                    <ShoppingCart size={18} /> Carrito
                    {cartItemCount > 0 && (
                      <span className="ml-auto bg-indigo-100 text-indigo-600 text-xs font-bold px-2 py-0.5 rounded-full">
                        {cartItemCount}
                      </span>
                    )}
                  </Link>
                  <Link
                    to={isAuthenticated ? '/account' : '/login'}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl"
                  >
                    <User size={18} /> {isAuthenticated ? 'Mi cuenta' : 'Iniciar sesión'}
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
