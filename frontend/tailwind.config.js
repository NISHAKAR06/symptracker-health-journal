/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          soft: '#EFF6FF',
        },
        secondary: {
          DEFAULT: '#0F766E',
          soft: '#F0FDFA',
        },
        canvas: '#F7F9FC',
        surface: '#FFFFFF',
        ink: {
          DEFAULT: '#172033',
          muted: '#64748B',
          subtle: '#94A3B8',
        },
        line: '#E7ECF2',
        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(23, 32, 51, 0.04)',
        'card-hover': '0 4px 12px -2px rgba(23, 32, 51, 0.06), 0 1px 3px 0 rgba(23, 32, 51, 0.04)',
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
};

