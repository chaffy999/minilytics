// Personal theme (CHAFFY LABS) on top of upstream's tailwind.config.js, which stays untouched.
// postcss.config.js points Tailwind at this file.
import base from './tailwind.config.js';

const { extend } = base.theme;
const c = extend.colors;
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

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
        // Values per mode live in personal.css (:root light, .dark dark).
        visitors: v('visitors'),
        revenue: v('revenue'),
        red: { ...c.red, 500: v('down'), 600: v('down-strong') },
        emerald: { ...c.emerald, 500: v('up'), 600: v('up-strong') },
        green: { 500: v('revenue') },
        violet: { ...c.violet, 500: v('accent') },
        // Upstream uses indigo for visitors; the personal theme keeps visitors grey.
        indigo: { ...c.indigo, 500: v('visitors'), 600: v('visitors-line') },
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
      },
    },
  },
};
