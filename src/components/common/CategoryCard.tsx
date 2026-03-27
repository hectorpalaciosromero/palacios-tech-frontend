import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { CategoryInfo } from '@/types';

interface CategoryCardProps {
  category: CategoryInfo;
  index?: number;
}

const emojiMap: Record<string, string> = {
  Laptop: '💻',
  Smartphone: '📱',
  Tablet: '📟',
  Headphones: '🎧',
  Keyboard: '⌨️',
  Mouse: '🖱️',
  Monitor: '🖥️',
  Watch: '⌚',
  Gamepad2: '🎮',
};

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link
        to={`/shop?category=${category.id}`}
        className="group flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
      >
        <div className="relative w-16 h-16 bg-white dark:bg-white rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 overflow-hidden shadow-sm">
          <img 
            src={category.image} 
            alt={category.name} 
            className="absolute inset-0 w-full h-full object-contain p-2 z-10" 
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <span className="text-3xl text-slate-300/50 absolute">{emojiMap[category.icon] || '📦'}</span>
        </div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
          {category.productCount} productos
        </p>
      </Link>
    </motion.div>
  );
}
