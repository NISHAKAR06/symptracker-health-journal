export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'primary',
}) {
  const accentClasses = {
    primary: 'bg-primary-soft text-primary-accent ring-1 ring-primary/25',
    secondary: 'bg-surface-forest text-secondary ring-1 ring-secondary/30',
    warning: 'bg-amber-500/15 text-warning ring-1 ring-amber-400/25',
    danger: 'bg-red-500/15 text-danger ring-1 ring-red-400/25',
    violet: 'bg-indigo-500/15 text-primary-accent ring-1 ring-primary-accent/25',
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-5 shadow-card transition-all duration-150 hover:border-line-strong hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted">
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

      <div className="mt-4">
        <div className="text-[28px] font-semibold leading-none tracking-[-0.025em] tabular-nums text-ink">
          {value}
        </div>
        {subtext && (
          <p
            className="mt-2 truncate text-xs text-ink-muted"
            title={typeof subtext === 'string' ? subtext : undefined}
          >
            {subtext}
          </p>
        )}
      </div>
    </div>
  );
}
