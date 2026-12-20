import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CalendarCheck2,
  ClipboardList,
  PlusCircle,
} from 'lucide-react';
import { SeverityChart } from '../components/analytics/SeverityChart';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/dashboard/StatCard';
import { useAnalytics } from '../hooks/useAnalytics';
import { formatShortChartDate } from '../utils/dateUtils';

export function Analytics({ patientId, refreshKey }) {
  const { analytics, loading, error, refetch } = useAnalytics(patientId, refreshKey);

  return (
    <div>
      <PageHeader
        title="Health Analytics"
        subtitle="Understand your symptom patterns over time."
        action={
          <Link
            to="/log"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 font-heading text-sm font-medium tracking-[0.015em] text-white shadow-glow transition-colors hover:bg-primary-hover"
          >
            <PlusCircle className="h-4 w-4" />
            Log Symptom
          </Link>
        }
      />

      {error && (
        <ErrorMessage
          title="Unable to load health analytics"
          message={error}
          onRetry={refetch}
          className="mb-6"
        />
      )}

      {loading ? (
        <div className="rounded-card border border-line bg-surface shadow-card">
          <LoadingSpinner label="Calculating 30-day symptom analytics..." />
        </div>
      ) : !error && analytics ? (
        <div className="space-y-6">
          {/* Period summary cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Symptoms (30d)"
              value={analytics.total_records}
              subtext={`Entries between ${formatShortChartDate(analytics.start_date)} – ${formatShortChartDate(analytics.end_date)}`}
              icon={ClipboardList}
              accent="primary"
            />
            <StatCard
              label="Average Severity"
              value={
                analytics.average_severity !== null
                  ? `${analytics.average_severity.toFixed(2)} / 10`
                  : '—'
              }
              subtext="Mean rating during 30-day window"
              icon={Activity}
              accent="secondary"
            />
            <StatCard
              label="Highest Severity"
              value={
                analytics.highest_severity !== null
                  ? `${analytics.highest_severity} / 10`
                  : '—'
              }
              subtext="Peak rating in the period"
              icon={AlertTriangle}
              accent={analytics.highest_severity >= 7 ? 'danger' : 'warning'}
            />
            <StatCard
              label="Active Logging Days"
              value={`${analytics.active_days} / ${analytics.period_days}`}
              subtext="Days with at least one entry"
              icon={CalendarCheck2}
              accent="violet"
            />
          </div>

          {/* Main 30-day trend chart */}
          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-heading text-base font-medium tracking-[-0.015em] text-ink">
                  30-Day Average Symptom Severity Trend
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Daily UTC averages for Patient{' '}
                  <span className="font-mono font-semibold tabular-nums text-ink">{patientId}</span>.
                  Future entries are excluded and days without logs remain blank.
                </p>
              </div>
              {analytics.average_severity !== null && (
                <div className="inline-flex items-center gap-2 self-start rounded-md border border-primary/20 bg-primary-soft px-3 py-1.5 font-mono text-xs font-medium text-ink-muted sm:self-auto">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>Period avg:</span>
                  <span className="font-semibold tabular-nums text-primary">
                    {analytics.average_severity.toFixed(2)} / 10
                  </span>
                </div>
              )}
            </div>

            {analytics.total_records === 0 ? (
              <EmptyState
                icon={BarChart3}
                title={`No analytics data yet for ${patientId}`}
                description="Once you record symptoms within the last 30 calendar days, your daily average severity trend will appear here automatically."
                action={
                  <Link
                    to="/log"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-heading text-sm font-medium tracking-[0.015em] text-white shadow-glow transition-colors hover:bg-primary-hover"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Log Your First Symptom
                  </Link>
                }
                className="border-line bg-canvas py-12"
              />
            ) : (
              <SeverityChart
                data={analytics.daily_trend}
                height={360}
                strokeColor="#4B5BFC"
              />
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
