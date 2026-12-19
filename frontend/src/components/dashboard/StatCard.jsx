export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'primary',
}) {
  const accentClasses = {
    primary: 'bg-primary-soft text-primary',
    secondary: 'bg-secondary-soft text-secondary',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-red-50 text-danger',
    violet: 'bg-indigo-50 text-indigo-600',
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-5 shadow-card transition-shadow duration-150 hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {label}
        </p>
        {Icon && (
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              accentClasses[accent] || accentClasses.primary
            }`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </div>
        )}
      </div>

      <div className="mt-3">
        <div className="text-2xl font-bold tracking-tight tabular-nums text-ink">
          {value}
        </div>
        {subtext && (
          <p className="mt-1 truncate text-xs text-ink-muted" title={typeof subtext === 'string' ? subtext : undefined}>
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}

