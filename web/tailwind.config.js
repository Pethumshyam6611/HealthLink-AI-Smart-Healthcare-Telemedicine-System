/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F1FD',
          100: '#D1E3FB',
          200: '#A3C7F7',
          300: '#75ABF3',
          400: '#478FEF',
          500: '#1A73E8', // Primary Blue
          600: '#155CBA',
          700: '#10458B',
          800: '#0A2E5D',
          900: '#05172E',
        },
        teal: {
          50: '#E0F2F1',
          100: '#B2DFDB',
          200: '#80CBC4',
          300: '#4DB6AC',
          400: '#26A69A',
          500: '#00897B', // Teal Accent
          600: '#00796B',
          700: '#00695C',
          800: '#00574B',
          900: '#004D40',
        },
        background: '#F5F8FA',
        surface: '#FFFFFF',
        error: '#E53935',
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
