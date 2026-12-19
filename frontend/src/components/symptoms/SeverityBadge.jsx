import { getSeverityMeta } from '../../utils/severityUtils';

export function SeverityBadge({ severity, showLabel = true, size = 'md' }) {
  const meta = getSeverityMeta(severity);
  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-xs gap-1.5'
      : 'px-2.5 py-1 text-xs gap-1.5';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-medium tabular-nums ${sizeClass}`}
      style={{
        backgroundColor: meta.bg,
        color: meta.text,
        borderColor: meta.border,
      }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: meta.color }}
        aria-hidden="true"
      />
      <span>{severity}/10</span>
      {showLabel && <span className="font-normal opacity-90">· {meta.label}</span>}
    </span>
  );
}

