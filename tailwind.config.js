/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'Arial', 'sans-serif'],
        en: ['Inter', 'Arial', 'sans-serif']
      },
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--brand-rgb) / <alpha-value>)',
          soft: 'rgb(var(--brand-soft-rgb) / <alpha-value>)',
          hover: 'rgb(var(--brand-hover-rgb) / <alpha-value>)',
          dark: '#0B0819',
          card: 'rgba(21, 16, 43, 0.7)',
          accent: '#6366F1',
          cyan: '#00F0FF',
          magenta: '#D946EF',
          gold: '#F59E0B'
        }
      },
      boxShadow: {
        '3d-sm': '0 2px 0 rgba(255,255,255,0.12) inset, 0 4px 10px -2px rgba(15,23,42,0.12)',
        '3d': '0 3px 0 rgba(255,255,255,0.18) inset, 0 10px 22px -6px rgba(79, 70, 229, 0.25)',
        '3d-cyan': '0 3px 0 rgba(255,255,255,0.25) inset, 0 8px 20px -2px rgba(0, 240, 255, 0.35)',
        '3d-magenta': '0 3px 0 rgba(255,255,255,0.25) inset, 0 8px 20px -2px rgba(217, 70, 239, 0.35)',
        glass: 'inset 0 1px 1px rgba(255,255,255,0.7), 0 10px 28px -8px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};
