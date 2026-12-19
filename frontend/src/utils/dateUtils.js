/**
 * Formatting helpers for UTC ISO timestamps returned by the Symptora API.
 */

export function parseUtcTimestamp(isoString) {
  if (!isoString) return null;
  // Ensure explicit UTC interpretation if timezone offset is absent
  const normalized =
    isoString.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(isoString)
      ? isoString
      : `${isoString}Z`;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatLocalDate(isoString) {
  const date = parseUtcTimestamp(isoString);
  if (!date) return '—';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatLocalTime(isoString) {
  const date = parseUtcTimestamp(isoString);
  if (!date) return '—';
  return date.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatShortChartDate(dateString) {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getTodayFormatted() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getLocalIsoDate(isoString) {
  const date = parseUtcTimestamp(isoString);
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

