import { formatLocalDate, formatLocalTime } from '../../utils/dateUtils';
import { SeverityBadge } from './SeverityBadge';

/**
 * Crisp Swiss thin-rule data table (horizontal dividers, no zebra striping).
 */
export function SymptomTable({ symptoms }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-surface-raised/60">
              <th className="w-20 px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                ID
              </th>
              <th className="px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                Symptom
              </th>
              <th className="w-44 px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                Severity
              </th>
              <th className="w-40 px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                Recorded Date
              </th>
              <th className="w-36 whitespace-nowrap px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                Recorded Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {symptoms.map((entry) => (
              <tr
                key={entry.id}
                className="transition-colors duration-150 hover:bg-canvas"
              >
                <td className="px-5 py-3.5 font-mono text-xs font-medium tabular-nums text-ink-subtle">
                  #{entry.id}
                </td>
                <td className="px-5 py-3.5 text-sm font-medium text-ink">
                  {entry.description}
                </td>
                <td className="px-5 py-3.5">
                  <SeverityBadge severity={entry.severity} />
                </td>
                <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-ink-muted">
                  {formatLocalDate(entry.timestamp)}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-ink-muted">
                  {formatLocalTime(entry.timestamp)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
