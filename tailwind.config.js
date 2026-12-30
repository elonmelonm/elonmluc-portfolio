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
        // Admin : même identité que le site (rouge, noir, blanc cassé)
        primary: '#c01119',
        secondary: '#0b0b0c',
        highlight: '#fef08a',
        'dark-bg': '#141416',
        'light-bg': '#f2f2f0',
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
