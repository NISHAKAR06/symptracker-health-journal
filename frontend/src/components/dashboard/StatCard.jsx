export function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'primary',
}) {
  const accentClasses = {
    primary: 'bg-primary-soft text-primary border-primary/15',
    secondary: 'bg-secondary-soft text-secondary border-secondary/15',
    warning: 'bg-amber-50 text-warning border-amber-200/70',
    danger: 'bg-red-50 text-danger border-red-200/70',
    violet: 'bg-[#F0F4FF] text-[#3B4FE0] border-[#D8E1FF]',
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-5 shadow-card transition-all duration-150 hover:border-line-strong hover:shadow-card-hover">
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-muted">
          {label}
        </p>
        {Icon && (
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
              accentClasses[accent] || accentClasses.primary
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={1.85} />
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="font-heading text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums text-ink">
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
