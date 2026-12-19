/**
 * High-contrast dark-mode clinical severity palette inspired by Whoop telemetry.
 */

export const SEVERITY_LEVELS = [
  {
    min: 1,
    max: 2,
    label: 'Very Mild',
    color: '#16E080',
    bg: 'rgba(4, 52, 36, 0.75)',
    text: '#5DF2AB',
    border: 'rgba(22, 224, 128, 0.28)',
  },
  {
    min: 3,
    max: 4,
    label: 'Mild',
    color: '#7D83FC',
    bg: 'rgba(79, 87, 251, 0.14)',
    text: '#A5A9FF',
    border: 'rgba(125, 131, 252, 0.30)',
  },
  {
    min: 5,
    max: 6,
    label: 'Moderate',
    color: '#FFBE0B',
    bg: 'rgba(255, 190, 11, 0.12)',
    text: '#FFD45C',
    border: 'rgba(255, 190, 11, 0.28)',
  },
  {
    min: 7,
    max: 8,
    label: 'Severe',
    color: '#FF7A2F',
    bg: 'rgba(255, 122, 47, 0.14)',
    text: '#FF9E66',
    border: 'rgba(255, 122, 47, 0.30)',
  },
  {
    min: 9,
    max: 10,
    label: 'Very Severe',
    color: '#FF3B5C',
    bg: 'rgba(255, 59, 92, 0.14)',
    text: '#FF7A90',
    border: 'rgba(255, 59, 92, 0.32)',
  },
];

export function getSeverityMeta(severity) {
  const value = Number(severity);
  if (!Number.isFinite(value) || value < 1) {
    return {
      label: 'Unknown',
      color: '#9EAFB4',
      bg: 'rgba(158, 175, 180, 0.10)',
      text: '#9EAFB4',
      border: 'rgba(158, 175, 180, 0.22)',
    };
  }
  const match = SEVERITY_LEVELS.find((lvl) => value >= lvl.min && value <= lvl.max);
  return match || SEVERITY_LEVELS[SEVERITY_LEVELS.length - 1];
}

export function getSeveritySliderGradient(severity) {
  const val = Math.min(10, Math.max(1, Number(severity) || 1));
  const pct = ((val - 1) / 9) * 100;
  const meta = getSeverityMeta(val);
  return `linear-gradient(to right, ${meta.color} 0%, ${meta.color} ${pct}%, #202832 ${pct}%, #202832 100%)`;
}
