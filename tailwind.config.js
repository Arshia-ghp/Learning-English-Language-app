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
        '3d-sm': '0 2px 0 rgba(255,255,255,0.1) inset, 0 4px 6px -1px rgba(0,0,0,0.5)',
        '3d': '0 3px 0 rgba(255,255,255,0.15) inset, 0 8px 16px -4px rgba(99, 102, 241, 0.3), 0 4px 12px rgba(0,0,0,0.4)',
        '3d-cyan': '0 3px 0 rgba(255,255,255,0.2) inset, 0 8px 20px -2px rgba(0, 240, 255, 0.4)',
        '3d-magenta': '0 3px 0 rgba(255,255,255,0.2) inset, 0 8px 20px -2px rgba(217, 70, 239, 0.4)',
        glass: 'inset 0 1px 1px rgba(255,255,255,0.15), 0 8px 32px 0 rgba(0,0,0,0.37)'
      },
      backgroundImage: {
        'gradient-mesh':
          'radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(217, 70, 239, 0.15) 0px, transparent 50%), radial-gradient(at 50% 0%, rgba(0, 240, 255, 0.1) 0px, transparent 50%)'
      }
    }
  },
  plugins: []
};
