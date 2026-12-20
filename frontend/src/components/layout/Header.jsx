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
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface/95 px-4 backdrop-blur-sm sm:px-6 lg:px-10">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate font-heading text-base font-medium tracking-[-0.02em] text-ink sm:text-[17px]">
            {title}
          </h1>
          {description && (
            <p className="hidden truncate text-xs text-ink-muted sm:block">{description}</p>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
        {/* Patient ID selector */}
        <label className="flex items-center gap-2 rounded-md border border-line bg-canvas px-2.5 py-1.5 transition-colors focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/15">
          <UserCheck className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink-muted md:inline">
            ID
          </span>
          <input
            id="header-patient-id"
            name="header_patient_id"
            type="text"
            value={draftId}
            onChange={(e) => setDraftId(e.target.value)}
            onBlur={commitPatientId}
            onKeyDown={handleKeyDown}
            maxLength={64}
            aria-label="Active Patient ID"
            placeholder="PAT001"
            className="w-20 bg-transparent font-mono text-xs font-semibold tabular-nums text-ink outline-none placeholder:text-ink-subtle sm:w-24"
          />
        </label>

        {/* Current date */}
        <div className="hidden items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted md:flex">
          <Calendar className="h-3.5 w-3.5 text-ink-subtle" />
          <span className="tabular-nums">{getTodayFormatted()}</span>
        </div>
      </div>
    </header>
  );
}
