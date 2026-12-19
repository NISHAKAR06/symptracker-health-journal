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
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink/25 backdrop-blur-[1px] lg:hidden"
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
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
              <Activity className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-ink">
                Symptora
              </span>
              <span className="block text-[11px] font-medium leading-none text-ink-muted">
                Health Journal
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
            Navigation
          </p>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-soft text-primary'
                    : 'text-ink-muted hover:bg-canvas hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-primary' : 'text-ink-subtle group-hover:text-ink-muted'
                    }`}
                    strokeWidth={isActive ? 2.1 : 1.8}
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom patient & privacy section */}
        <div className="border-t border-line p-4 space-y-3">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/70 px-3 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
              <User className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-ink-muted">Active Patient</p>
              <p className="truncate text-sm font-semibold tabular-nums text-ink">
                {patientId || 'PAT001'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-canvas px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
            <span>
              Records are stored locally in your Symptora SQLite database and scoped by Patient ID.
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

