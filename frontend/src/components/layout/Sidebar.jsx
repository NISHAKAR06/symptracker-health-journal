import { NavLink } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/log', label: 'Log Symptoms', icon: PlusCircle },
  { to: '/history', label: 'Symptom History', icon: ClipboardList },
  { to: '/analytics', label: 'Health Analytics', icon: BarChart3 },
];

export function Sidebar({ patientId, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink/30 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary navigation"
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white shadow-sm">
              <Activity className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </div>
            <div>
              <span className="block font-heading text-base font-medium tracking-[-0.02em] text-ink">
                Symptora
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                Health Platform
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-0.5 px-3 py-5">
          <p className="mb-2.5 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
            Workspace
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-soft text-primary'
                    : 'text-ink-muted hover:bg-surface-raised hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[17px] w-[17px] shrink-0 transition-colors ${
                      isActive ? 'text-primary' : 'text-ink-subtle group-hover:text-ink-muted'
                    }`}
                    strokeWidth={isActive ? 2.1 : 1.75}
                  />
                  <span>{label}</span>
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom patient & privacy section */}
        <div className="space-y-3 border-t border-line p-4">
          <div className="flex items-center gap-3 rounded-lg border border-line bg-canvas px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
              <User className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                Active Patient
              </p>
              <p className="truncate font-mono text-xs font-semibold tabular-nums text-ink">
                {patientId || 'PAT001'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-line bg-surface-raised/60 px-3 py-2.5 text-[11px] leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <span>
              Stored locally in SQLite and strictly isolated per Patient ID.
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
