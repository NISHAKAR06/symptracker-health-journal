/**
 * Crisp Swiss light-mode severity palette tuned for Sardine AI aesthetics.
 */

export const SEVERITY_LEVELS = [
  {
    min: 1,
    max: 2,
    label: 'Very Mild',
    color: '#16A34A',
    bg: '#F0FDF4',
    text: '#15803D',
    border: '#BBF7D0',
  },
  {
    min: 3,
    max: 4,
    label: 'Mild',
    color: '#4B5BFC',
    bg: '#EEF1FF',
    text: '#3A49E6',
    border: '#C7D2FE',
  },
  {
    min: 5,
    max: 6,
    label: 'Moderate',
    color: '#D97706',
    bg: '#FFFBEB',
    text: '#B45309',
    border: '#FDE68A',
  },
  {
    min: 7,
    max: 8,
    label: 'Severe',
    color: '#EA580C',
    bg: '#FFF7ED',
    text: '#C2410C',
    border: '#FED7AA',
  },
  {
    min: 9,
    max: 10,
    label: 'Very Severe',
    color: '#DC2626',
    bg: '#FEF2F2',
    text: '#B91C1C',
    border: '#FECACA',
  },
];

export function getSeverityMeta(severity) {
  const value = Number(severity);
  if (!Number.isFinite(value) || value < 1) {
    return {
      label: 'Unknown',
      color: '#6B7C99',
      bg: '#F1F4F9',
      text: '#475569',
      border: '#CBD4E3',
    };
  }
  const match = SEVERITY_LEVELS.find((lvl) => value >= lvl.min && value <= lvl.max);
  return match || SEVERITY_LEVELS[SEVERITY_LEVELS.length - 1];
}

export function getSeveritySliderGradient(severity) {
  const val = Math.min(10, Math.max(1, Number(severity) || 1));
  const pct = ((val - 1) / 9) * 100;
  const meta = getSeverityMeta(val);
  return `linear-gradient(to right, ${meta.color} 0%, ${meta.color} ${pct}%, #E2E7F0 ${pct}%, #E2E7F0 100%)`;
}
