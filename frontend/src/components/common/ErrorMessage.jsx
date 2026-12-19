import { AlertCircle, RefreshCw } from 'lucide-react';

export function ErrorMessage({
  title = 'Unable to load data',
  message = 'An unexpected error occurred. Please try again.',
  onRetry = null,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col gap-4 rounded-card border border-red-500/30 bg-red-950/35 p-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-500/15 text-danger">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-red-200">{title}</h3>
          <p className="mt-0.5 text-sm text-red-300/90">{message}</p>
        </div>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-pill border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-100 transition-colors hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-400/40"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      )}
    </div>
  );
}
