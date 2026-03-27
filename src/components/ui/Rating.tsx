import { Star, StarHalf } from 'lucide-react';

interface RatingProps {
  value: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
  showCount?: boolean;
}

export function Rating({ value, reviewCount, size = 'sm', showCount = true }: RatingProps) {
  const iconSize = size === 'sm' ? 14 : 18;
  const fullStars = Math.floor(value);
  const hasHalf = value % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} size={iconSize} className="fill-amber-400 text-amber-400" />
        ))}
        {hasHalf && <StarHalf size={iconSize} className="fill-amber-400 text-amber-400" />}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star key={`empty-${i}`} size={iconSize} className="text-slate-300 dark:text-slate-600" />
        ))}
      </div>
      {showCount && reviewCount !== undefined && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
