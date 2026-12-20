export function PageHeader({ title, subtitle, action = null }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="font-heading text-3xl font-medium leading-[1.1] tracking-[-0.04em] text-ink sm:text-[32px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm text-ink-muted sm:text-[15px]">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
