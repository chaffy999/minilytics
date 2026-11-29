import { labs } from './src/dashboard/theme.ts';
// Colours that change in dark mode read CSS variables (set in styles.css), so components need no dark: classes.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (hue, shades) => Object.fromEntries(shades.map((n) => [n, v(`${hue}-${n}`)]));

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/dashboard/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', '"SF Mono"', 'Menlo', 'monospace'],
      },
      colors: {
        /** The page background. */
        paper: v('paper'),
        /** Cards, buttons and inputs (white in light mode). */
        surface: v('surface'),
        ink: v('ink'),
        // Personal theme (CHAFFY LABS): text-white / bg-white follow the surface, so they read on the dark ground.
        white: v('surface'),
        visitors: labs.visitors,
        revenue: labs.signal,
        revenueSoft: v('revenue-soft'),
        visitorsSoft: v('visitors-soft'),
        // zinc-950 stays near-black in both modes (code blocks, tooltips).
        zinc: { ...scale('zinc', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]), 950: '#09090b' },
        stone: scale('stone', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
        // Only the tints (backgrounds) and the dark text shades flip; the 500-600 accents read well on both.
        amber: scale('amber', [50, 200, 700, 800, 900]),
        red: { ...scale('red', [50, 200, 700]), 500: '#f58a84', 600: '#ef6b63' },
        // softer than the revenue green, so "up" deltas don't read as money
        emerald: { ...scale('emerald', [50, 100, 200, 800]), 500: '#5fbf80', 600: '#7fc79a' },
        green: { 500: labs.signal },
        violet: { ...scale('violet', [50, 200, 700]), 500: '#9a88e6' },
        // Upstream uses indigo for visitors; the personal theme keeps visitors grey.
        indigo: { ...scale('indigo', [50, 100]), 500: labs.visitors, 600: '#c4c6c1' },
        sky: scale('sky', [50, 700]),
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(242,242,240,0.02)',
        elevated: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};
