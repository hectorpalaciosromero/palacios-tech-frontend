import { Minus, Plus } from 'lucide-react';
import { clsx } from 'clsx';

interface QuantitySelectorProps {
  quantity: number;
  maxQuantity?: number;
  onChange: (quantity: number) => void;
  size?: 'sm' | 'md';
}

export function QuantitySelector({ quantity, maxQuantity = 99, onChange, size = 'md' }: QuantitySelectorProps) {
  const buttonSize = size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';
  const iconSize = size === 'sm' ? 14 : 16;

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        disabled={quantity <= 1}
        className={clsx(
          buttonSize,
          'flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 transition-all cursor-pointer',
          'hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed',
        )}
        aria-label="Reducir cantidad"
      >
        <Minus size={iconSize} />
      </button>
      <span
        className={clsx(
          'flex items-center justify-center font-semibold text-slate-900 dark:text-white min-w-[2.5rem] text-center',
          size === 'sm' ? 'text-sm' : 'text-base',
        )}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(maxQuantity, quantity + 1))}
        disabled={quantity >= maxQuantity}
        className={clsx(
          buttonSize,
          'flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 transition-all cursor-pointer',
          'hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed',
        )}
        aria-label="Aumentar cantidad"
      >
        <Plus size={iconSize} />
      </button>
    </div>
  );
}
