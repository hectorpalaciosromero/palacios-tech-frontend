import { ShoppingBag, Search, Heart, PackageX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

interface EmptyStateProps {
  type: 'cart' | 'wishlist' | 'search' | 'products';
  title?: string;
  description?: string;
}

const defaultContent: Record<EmptyStateProps['type'], { icon: React.ReactNode; title: string; description: string; cta: string; link: string }> = {
  cart: {
    icon: <ShoppingBag className="w-16 h-16 text-slate-300 dark:text-slate-600" strokeWidth={1.5} />,
    title: 'Tu carrito está vacío',
    description: 'Explora nuestro catálogo y encuentra la tecnología perfecta para ti.',
    cta: 'Explorar productos',
    link: '/shop',
  },
  wishlist: {
    icon: <Heart className="w-16 h-16 text-slate-300 dark:text-slate-600" strokeWidth={1.5} />,
    title: 'No tienes favoritos aún',
    description: 'Guarda productos que te interesen para encontrarlos fácilmente después.',
    cta: 'Descubrir productos',
    link: '/shop',
  },
  search: {
    icon: <Search className="w-16 h-16 text-slate-300 dark:text-slate-600" strokeWidth={1.5} />,
    title: 'Sin resultados',
    description: 'Intenta con otros términos de búsqueda o ajusta los filtros.',
    cta: 'Ver todos los productos',
    link: '/shop',
  },
  products: {
    icon: <PackageX className="w-16 h-16 text-slate-300 dark:text-slate-600" strokeWidth={1.5} />,
    title: 'No hay productos disponibles',
    description: 'Vuelve a intentarlo más tarde o ajusta los filtros de búsqueda.',
    cta: 'Resetear filtros',
    link: '/shop',
  },
};

export function EmptyState({ type, title, description }: EmptyStateProps) {
  const content = defaultContent[type];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="mb-6 p-6 rounded-full bg-slate-50 dark:bg-slate-800/50">
        {content.icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
        {title || content.title}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8">
        {description || content.description}
      </p>
      <Link to={content.link}>
        <Button variant="primary" size="lg">
          {content.cta}
        </Button>
      </Link>
    </div>
  );
}
