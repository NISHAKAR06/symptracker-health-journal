/**
 * Visual metadata and clinical scale labels for symptom severities (1–10).
 */

export const SEVERITY_LEVELS = [
  { min: 1, max: 2, label: 'Very Mild', color: '#16A34A', bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' },
  { min: 3, max: 4, label: 'Mild', color: '#0F766E', bg: '#F0FDFA', text: '#0F766E', border: '#99F6E4' },
  { min: 5, max: 6, label: 'Moderate', color: '#D97706', bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
  { min: 7, max: 8, label: 'Severe', color: '#EA580C', bg: '#FFF7ED', text: '#C2410C', border: '#FED7AA' },
  { min: 9, max: 10, label: 'Very Severe', color: '#DC2626', bg: '#FEF2F2', text: '#B91C1C', border: '#FECACA' },
];

export function getSeverityMeta(severity) {
  const value = Number(severity);
  if (!Number.isFinite(value) || value < 1) {
    return {
      label: 'Unknown',
      color: '#64748B',
      bg: '#F1F5F9',
      text: '#475569',
      border: '#CBD5E1',
    };
  }
  const match = SEVERITY_LEVELS.find((lvl) => value >= lvl.min && value <= lvl.max);
  return match || SEVERITY_LEVELS[SEVERITY_LEVELS.length - 1];
}

export function getSeveritySliderGradient(severity) {
  const val = Math.min(10, Math.max(1, Number(severity) || 1));
  const pct = ((val - 1) / 9) * 100;
  const meta = getSeverityMeta(val);
  return `linear-gradient(to right, ${meta.color} 0%, ${meta.color} ${pct}%, #E7ECF2 ${pct}%, #E7ECF2 100%)`;
}

