import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading data...', className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-14 text-ink-muted ${className}`}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

