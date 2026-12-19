import { useEffect, useState } from 'react';
import { Calendar, Menu, UserCheck } from 'lucide-react';
import { getTodayFormatted } from '../../utils/dateUtils';

export function Header({
  title,
  description,
  patientId,
  onPatientIdChange,
  onOpenSidebar,
}) {
  const [draftId, setDraftId] = useState(patientId);

  useEffect(() => {
    setDraftId(patientId);
  }, [patientId]);

  const commitPatientId = () => {
    const cleaned = draftId.trim();
    if (cleaned && cleaned !== patientId) {
      onPatientIdChange(cleaned);
    } else if (!cleaned) {
      setDraftId(patientId);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      commitPatientId();
      event.currentTarget.blur();
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-canvas/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-semibold uppercase tracking-[0.06em] text-ink sm:text-base">
            {title}
          </h1>
          {description && (
            <p className="hidden truncate text-xs text-ink-muted sm:block">{description}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        {/* Patient ID selector */}
        <label className="flex items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 transition-colors focus-within:border-primary-accent focus-within:ring-2 focus-within:ring-primary/25">
          <UserCheck className="h-4 w-4 shrink-0 text-primary-accent" />
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-subtle md:inline">
            ID
          </span>
          <input
            type="text"
            value={draftId}
            onChange={(e) => setDraftId(e.target.value)}
            onBlur={commitPatientId}
            onKeyDown={handleKeyDown}
            maxLength={64}
            aria-label="Active Patient ID"
            placeholder="PAT001"
            className="w-20 bg-transparent text-xs font-semibold tabular-nums text-ink outline-none placeholder:text-ink-subtle sm:w-24 sm:text-sm"
          />
        </label>

        {/* Current date */}
        <div className="hidden items-center gap-1.5 rounded-pill border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted md:flex">
          <Calendar className="h-3.5 w-3.5 text-ink-subtle" />
          <span className="tabular-nums">{getTodayFormatted()}</span>
        </div>
      </div>
    </header>
  );
}
