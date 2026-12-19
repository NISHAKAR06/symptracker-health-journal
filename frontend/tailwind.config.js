/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Whoop-inspired dark scientific precision palette
        primary: {
          DEFAULT: '#4F57FB',
          hover: '#6369FC',
          accent: '#7D83FC',
          soft: 'rgba(79, 87, 251, 0.14)',
        },
        secondary: {
          DEFAULT: '#16E080',
          surface: '#043424',
          soft: 'rgba(4, 52, 36, 0.72)',
        },
        canvas: '#0A0D10',
        surface: {
          DEFAULT: '#11161C',
          raised: '#171E26',
          forest: '#043424',
        },
        ink: {
          DEFAULT: '#F5F7FA',
          muted: '#9EAFB4',
          subtle: '#7C7C7B',
        },
        line: {
          DEFAULT: '#202832',
          strong: '#2E3947',
        },
        success: '#16E080',
        warning: '#FFBE0B',
        danger: '#FF3B5C',
      },
      fontFamily: {
        sans: ['"proxima-nova"', '"Plus Jakarta Sans"', 'Arial', 'Helvetica', 'sans-serif'],
      },
      boxShadow: {
        card: '0 0 0 1px rgba(255, 255, 255, 0.02), 0 8px 24px -12px rgba(0, 0, 0, 0.65)',
        'card-hover': '0 0 0 1px rgba(125, 131, 252, 0.25), 0 12px 32px -12px rgba(0, 0, 0, 0.8)',
        glow: '0 0 0 1px rgba(79, 87, 251, 0.35), 0 0 24px -6px rgba(79, 87, 251, 0.45)',
      },
      borderRadius: {
        card: '16px',
        pill: '50px',
      },
      maxWidth: {
        container: '1440px',
      },
    },
  },
  plugins: [],
};
