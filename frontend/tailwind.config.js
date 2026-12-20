/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sardine AI inspired Swiss minimalist light palette
        primary: {
          DEFAULT: '#4B5BFC',
          hover: '#3A49E6',
          accent: '#7EA1F3',
          soft: '#EEF1FF',
        },
        secondary: {
          DEFAULT: '#0F766E',
          surface: '#ECFDF5',
          soft: '#E6F4F1',
        },
        canvas: '#F6F8FC',
        surface: {
          DEFAULT: '#FFFFFF',
          raised: '#F1F4F9',
          forest: '#ECFDF5',
        },
        ink: {
          DEFAULT: '#081026',
          muted: '#6B7C99',
          subtle: '#A4ACC4',
        },
        line: {
          DEFAULT: '#E2E7F0',
          strong: '#CBD4E3',
        },
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"fkGroteskNeue"', '"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"fkGroteskMono"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(8, 16, 38, 0.04)',
        'card-hover': '0 4px 12px -2px rgba(8, 16, 38, 0.06), 0 1px 3px 0 rgba(8, 16, 38, 0.03)',
        glow: '0 1px 3px 0 rgba(75, 91, 252, 0.25), 0 4px 12px -2px rgba(75, 91, 252, 0.18)',
      },
      borderRadius: {
        card: '12px',
        pill: '8px',
      },
      maxWidth: {
        container: '1440px',
      },
    },
  },
  plugins: [],
};
