/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        // Site public
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      colors: {
        // Admin (identité d'origine)
        primary: '#3b82f6',
        secondary: '#6b7280',
        highlight: '#fef08a',
        'dark-bg': '#030712',
        'light-bg': '#ffffff',
        // Site public : tokens pilotés par les variables CSS de index.css
        paper: token('paper'),
        surface: token('surface'),
        ink: token('ink'),
        muted: token('muted'),
        rule: token('rule'),
        brand: token('brand'),
        'brand-soft': token('brand-soft'),
        live: token('live'),
      },
    },
  },
  plugins: [],
};
