import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { formatLocalDate, formatLocalTime } from '../../utils/dateUtils';
import { SeverityBadge } from '../symptoms/SeverityBadge';

export function RecentSymptoms({ symptoms }) {
  // Show the latest five entries (most recent first for the overview feed)
  const latestFive = [...symptoms].slice(-5).reverse();

  return (
    <div className="flex h-full flex-col rounded-card border border-line bg-surface shadow-card">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">Recent Symptom Activity</h3>
          <p className="text-xs text-ink-muted">Latest 5 recorded entries</p>
        </div>
        <Link
          to="/history"
          className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-line">
        {latestFive.map((entry) => (
          <div
            key={entry.id}
            className="flex items-start justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-canvas/70"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink" title={entry.description}>
                {entry.description}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs tabular-nums text-ink-muted">
                <Clock className="h-3 w-3 shrink-0 text-ink-subtle" />
                <span>{formatLocalDate(entry.timestamp)}</span>
                <span className="text-ink-subtle">·</span>
                <span>{formatLocalTime(entry.timestamp)}</span>
              </p>
            </div>
            <div className="shrink-0">
              <SeverityBadge severity={entry.severity} showLabel={false} size="sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

