interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}

export function SectionHeader({ title, subtitle, align = 'center', action }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8 ${align === 'center' ? 'sm:items-center sm:justify-center text-center' : ''}`}>
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
