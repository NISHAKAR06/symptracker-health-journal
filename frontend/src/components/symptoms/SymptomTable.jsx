import { formatLocalDate, formatLocalTime } from '../../utils/dateUtils';
import { SeverityBadge } from './SeverityBadge';

/**
 * Clean, thin-rule data table following the Inspo spec-sheet archetype:
 * horizontal dividers, no zebra striping, subtle hover tint to track across columns.
 */
export function SymptomTable({ symptoms }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-canvas/70">
              <th className="w-20 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                ID
              </th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Symptom
              </th>
              <th className="w-44 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Severity
              </th>
              <th className="w-40 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Recorded Date
              </th>
              <th className="w-32 px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Recorded Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {symptoms.map((entry) => (
              <tr
                key={entry.id}
                className="transition-colors duration-150 hover:bg-canvas/80"
              >
                <td className="px-5 py-3.5 text-sm font-medium tabular-nums text-ink-subtle">
                  #{entry.id}
                </td>
                <td className="px-5 py-3.5 text-sm font-medium text-ink">
                  {entry.description}
                </td>
                <td className="px-5 py-3.5">
                  <SeverityBadge severity={entry.severity} />
                </td>
                <td className="px-5 py-3.5 text-sm tabular-nums text-ink-muted">
                  {formatLocalDate(entry.timestamp)}
                </td>
                <td className="px-5 py-3.5 text-sm tabular-nums text-ink-muted">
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

