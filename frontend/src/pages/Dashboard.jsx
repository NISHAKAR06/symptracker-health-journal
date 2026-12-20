import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Clock,
  ClipboardList,
  PlusCircle,
} from 'lucide-react';
import { SeverityChart } from '../components/analytics/SeverityChart';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { PageHeader } from '../components/common/PageHeader';
import { RecentSymptoms } from '../components/dashboard/RecentSymptoms';
import { StatCard } from '../components/dashboard/StatCard';
import { useAnalytics } from '../hooks/useAnalytics';
import { useSymptoms } from '../hooks/useSymptoms';
import { formatLocalDate } from '../utils/dateUtils';

export function Dashboard({ patientId, refreshKey }) {
  const {
    symptoms,
    total,
    loading: symptomsLoading,
    error: symptomsError,
    refetch: refetchSymptoms,
  } = useSymptoms(patientId, refreshKey);

  const {
    analytics,
    loading: analyticsLoading,
    error: analyticsError,
    refetch: refetchAnalytics,
  } = useAnalytics(patientId, refreshKey);

  const loading = symptomsLoading || analyticsLoading;
  const error = symptomsError || analyticsError;

  const handleRetry = () => {
    refetchSymptoms();
    refetchAnalytics();
  };

  const averageSeverity =
    symptoms.length > 0
      ? (symptoms.reduce((sum, s) => sum + s.severity, 0) / symptoms.length).toFixed(1)
      : null;

  const highestSeverity =
    symptoms.length > 0 ? Math.max(...symptoms.map((s) => s.severity)) : null;

  const latestSymptom = symptoms.length > 0 ? symptoms[symptoms.length - 1] : null;

  return (
    <div>
      <PageHeader
        title="Good day!"
        subtitle="Here's an overview of your symptom tracking activity."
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
          title="Could not load dashboard data"
          message={error}
          onRetry={handleRetry}
          className="mb-6"
        />
      )}

      {loading ? (
        <div className="rounded-card border border-line bg-surface shadow-card">
          <LoadingSpinner label="Loading your health overview..." />
        </div>
      ) : !error && total === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={`No symptoms recorded for ${patientId}`}
          description="Start tracking how you feel to view severity summaries, recent activity, and your 30-day symptom trend."
          action={
            <Link
              to="/log"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-heading text-sm font-medium tracking-[0.015em] text-white shadow-glow transition-colors hover:bg-primary-hover"
            >
              <PlusCircle className="h-4 w-4" />
              Log Your First Symptom
            </Link>
          }
        />
      ) : !error ? (
        <div className="space-y-6">
          {/* Bento Grid: Four summary stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Entries"
              value={total}
              subtext={`Recorded for ${patientId}`}
              icon={ClipboardList}
              accent="primary"
            />
            <StatCard
              label="Average Severity"
              value={`${averageSeverity} / 10`}
              subtext="Across all logged symptoms"
              icon={Activity}
              accent="secondary"
            />
            <StatCard
              label="Highest Severity"
              value={`${highestSeverity} / 10`}
              subtext="Peak recorded rating"
              icon={AlertTriangle}
              accent={highestSeverity >= 7 ? 'danger' : 'warning'}
            />
            <StatCard
              label="Latest Symptom"
              value={latestSymptom ? formatLocalDate(latestSymptom.timestamp) : '—'}
              subtext={latestSymptom ? latestSymptom.description : 'No entries yet'}
              icon={Clock}
              accent="violet"
            />
          </div>

          {/* Bento Grid: Trend chart + Recent activity */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col rounded-card border border-line bg-surface p-5 shadow-card lg:col-span-7 sm:p-6">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-sm font-medium tracking-[-0.01em] text-ink">
                    30-Day Severity Trend
                  </h3>
                  <p className="text-xs text-ink-muted">
                    Daily average severity rating (gaps indicate days with no logs)
                  </p>
                </div>
                <Link
                  to="/analytics"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary-hover"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {analytics && analytics.total_records > 0 ? (
                <SeverityChart
                  data={analytics.daily_trend}
                  height={280}
                  strokeColor="#4B5BFC"
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-line-strong bg-canvas px-4 py-12 text-center">
                  <BarChart3 className="mb-2 h-6 w-6 text-ink-subtle" />
                  <p className="text-sm font-medium text-ink">
                    No entries in the last 30 days
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Log a symptom today to start building your trend line.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <RecentSymptoms symptoms={symptoms} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
