/**
 * Personal theme: CHAFFY LABS colours (dark only, green for revenue).
 *
 * The Tailwind colours read CSS variables (styles.css), whose values are these colours.
 * Charts, MapLibre markers and inline SVGs need raw values: they read `chart` below.
 */

export const labs = {
  bg: '#0e0f0e',
  surface: '#151715',
  surface2: '#1b1d1b',
  fg: '#f2f2f0',
  muted: '#9a9c98',
  faint: '#5f625e',
  line: '#2a2d2a',
  signal: '#39d353',
  visitors: '#a3a6a0',
  g1: '#0e4429',
  g2: '#006d32',
  g3: '#26a641',
};

/** Raw values for recharts, MapLibre markers and inline SVGs. */
export const chart = {
  revenue: labs.signal,
  visitors: labs.visitors,
  visitorsLine: '#c4c6c1',
  grid: labs.line,
  tick: labs.faint,
  cursor: 'rgba(242,242,240,0.04)',
  dotRing: labs.surface,
  logoBg: labs.surface2,
};
