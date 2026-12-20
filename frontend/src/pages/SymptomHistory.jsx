import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, FilterX, PlusCircle, Search } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { PageHeader } from '../components/common/PageHeader';
import { SymptomTable } from '../components/symptoms/SymptomTable';
import { useSymptoms } from '../hooks/useSymptoms';
import { getLocalIsoDate } from '../utils/dateUtils';

const SEVERITY_FILTERS = [
  { value: 'all', label: 'All severities' },
  { value: '1-2', label: 'Very Mild (1–2)', min: 1, max: 2 },
  { value: '3-4', label: 'Mild (3–4)', min: 3, max: 4 },
  { value: '5-6', label: 'Moderate (5–6)', min: 5, max: 6 },
  { value: '7-8', label: 'Severe (7–8)', min: 7, max: 8 },
  { value: '9-10', label: 'Very Severe (9–10)', min: 9, max: 10 },
];

export function SymptomHistory({ patientId, refreshKey }) {
  const { symptoms, total, loading, error, refetch } = useSymptoms(patientId, refreshKey);

  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const hasActiveFilters =
    searchQuery.trim() !== '' || severityFilter !== 'all' || dateFilter !== '';

  const clearFilters = () => {
    setSearchQuery('');
    setSeverityFilter('all');
    setDateFilter('');
  };

  // Preserve exact ascending backend order (do NOT reverse!)
  const filteredSymptoms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sevRule = SEVERITY_FILTERS.find((f) => f.value === severityFilter);

    return symptoms.filter((entry) => {
      if (query && !entry.description.toLowerCase().includes(query)) {
        return false;
      }
      if (sevRule && sevRule.min !== undefined) {
        if (entry.severity < sevRule.min || entry.severity > sevRule.max) {
          return false;
        }
      }
      if (dateFilter) {
        const entryDate = getLocalIsoDate(entry.timestamp);
        if (entryDate !== dateFilter) {
          return false;
        }
      }
      return true;
    });
  }, [symptoms, searchQuery, severityFilter, dateFilter]);

  return (
    <div>
      <PageHeader
        title="Symptom History"
        subtitle="Review your previously recorded symptoms in chronological order (latest entries appear at the bottom)."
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

      {/* Summary & Filters bar */}
      <div className="mb-5 rounded-card border border-line bg-surface p-4 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            <span>Patient ID</span>
            <span className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-ink">
              {patientId}
            </span>
          </div>
          <div className="font-mono text-xs font-medium tabular-nums text-ink-muted">
            {hasActiveFilters ? (
              <>
                Showing <span className="font-semibold text-ink">{filteredSymptoms.length}</span>{' '}
                of <span className="font-semibold text-ink">{total}</span> records
              </>
            ) : (
              <>
                Total records: <span className="font-semibold text-ink">{total}</span>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Search */}
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search symptom description..."
              aria-label="Search symptom description"
              className="w-full rounded-md border border-line bg-canvas py-2 pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {/* Severity filter */}
          <div className="md:col-span-3">
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              aria-label="Filter by severity range"
              className="w-full rounded-md border border-line bg-canvas px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
            >
              {SEVERITY_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date filter */}
          <div className="md:col-span-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by recorded date"
              className="w-full rounded-md border border-line bg-canvas px-3 py-2 font-mono text-xs tabular-nums text-ink outline-none transition-colors focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {/* Clear filters */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink disabled:cursor-not-allowed disabled:opacity-45"
            >
              <FilterX className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>
      </div>

      {error && (
        <ErrorMessage
          title="Unable to fetch symptom history"
          message={error}
          onRetry={refetch}
          className="mb-5"
        />
      )}

      {loading ? (
        <div className="rounded-card border border-line bg-surface shadow-card">
          <LoadingSpinner label="Loading symptom history..." />
        </div>
      ) : !error && total === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={`No symptom entries found for ${patientId}`}
          description="Entries you record will appear here in chronological order so you can review them or share them with your healthcare provider."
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
      ) : !error && filteredSymptoms.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching records"
          description="No symptom entries match your current search or filter criteria. Try adjusting or clearing the filters."
          action={
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-raised"
            >
              <FilterX className="h-4 w-4" />
              Clear Filters
            </button>
          }
        />
      ) : !error ? (
        <SymptomTable symptoms={filteredSymptoms} />
      ) : null}
    </div>
  );
}
