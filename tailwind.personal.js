// Personal theme (CHAFFY LABS) on top of upstream's tailwind.config.js, which stays untouched.
// postcss.config.js points Tailwind at this file.
import base from './tailwind.config.js';
import { labs } from './src/dashboard/theme.ts';

const { extend } = base.theme;
const c = extend.colors;

/** @type {import('tailwindcss').Config} */
export default {
  ...base,
  theme: {
    ...base.theme,
    extend: {
      ...extend,
      fontFamily: {
        ...extend.fontFamily,
        mono: ['"JetBrains Mono"', 'ui-monospace', '"SF Mono"', 'Menlo', 'monospace'],
      },
      colors: {
        ...c,
        // text-white / bg-white follow the surface, so they read on the dark ground.
        white: 'rgb(var(--surface) / <alpha-value>)',
        visitors: labs.visitors,
        revenue: labs.signal,
        red: { ...c.red, 500: '#f58a84', 600: '#ef6b63' },
        // softer than the revenue green, so "up" deltas don't read as money
        emerald: { ...c.emerald, 500: '#5fbf80', 600: '#7fc79a' },
        green: { 500: labs.signal },
        violet: { ...c.violet, 500: '#9a88e6' },
        // Upstream uses indigo for visitors; the personal theme keeps visitors grey.
        indigo: { ...c.indigo, 500: labs.visitors, 600: labs.visitorsLine },
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(242,242,240,0.02)',
        elevated: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)',
      },
    },
  },
};
