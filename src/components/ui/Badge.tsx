import { clsx } from 'clsx';
import type { ProductBadge } from '@/types';

interface BadgeProps {
  variant: ProductBadge | 'category' | 'stock' | 'out-of-stock';
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  new: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  sale: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
  bestseller: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  limited: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  category: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20',
  stock: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  'out-of-stock': 'bg-slate-500/10 text-slate-500 border-slate-500/20',
};

const badgeLabels: Record<ProductBadge, string> = {
  new: 'Nuevo',
  sale: 'Oferta',
  bestseller: 'Más vendido',
  limited: 'Edición limitada',
};

export function Badge({ variant, children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide uppercase',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ProductBadgeLabel({ badge }: { badge: ProductBadge }) {
  return <Badge variant={badge}>{badgeLabels[badge]}</Badge>;
}
