import { colors } from './src/dashboard/theme.ts';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/dashboard/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', '"SF Mono"', 'Menlo', 'monospace'],
      },
      colors,
      boxShadow: { card: '0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(242,242,240,0.02)' },
    },
  },
  plugins: [],
};
