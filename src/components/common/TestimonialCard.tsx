import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import type { Testimonial } from '@/data';
import { getInitials, stringToColor } from '@/utils';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col"
    >
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
        ))}
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1 mb-6">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
          style={{ backgroundColor: stringToColor(testimonial.name) }}
        >
          {getInitials(testimonial.name)}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {testimonial.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
