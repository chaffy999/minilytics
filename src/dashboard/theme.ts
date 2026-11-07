/**
 * Personal theme: CHAFFY LABS colours (dark only, green for revenue).
 *
 * The component classes are left untouched: the Tailwind palettes they use
 * (stone, white, ink, paper, revenue, visitors, red, amber, emerald, violet…)
 * are remapped here. Light shades become dark, dark shades become light, so
 * `bg-white` is a dark card and `text-stone-500` a muted light grey.
 * Charts and SVGs read the same values through `chart` below.
 */

export const labs = {
  bg: '#0e0f0e',
  surface: '#151715',
  surface2: '#1b1d1b',
  fg: '#f2f2f0',
  muted: '#9a9c98',
  faint: '#5f625e',
  signal: '#39d353',
  g1: '#0e4429',
  g2: '#006d32',
  g3: '#26a641',
};

/** stone, inverted. 900 stays the darkest shade: it is only used for dark overlays and code blocks. */
export const stone = {
  50: '#1b1d1b',
  100: '#212421',
  200: '#2a2d2a',
  300: '#3a3d39',
  400: '#6b6e69',
  500: '#9a9c98',
  600: '#b9bbb6',
  700: '#d6d7d3',
  800: '#e6e6e3',
  900: '#070807',
  950: '#050605',
};

export const colors = {
  paper: labs.bg,
  ink: labs.fg,
  white: labs.surface,
  revenue: labs.signal,
  revenueSoft: labs.g1,
  visitors: '#a3a6a0',
  visitorsSoft: '#232623',
  stone,
  // status colours, inverted for a dark ground
  red: { 50: '#2a1514', 200: '#5c2826', 500: '#f58a84', 600: '#ef6b63', 700: '#ff9d96' },
  amber: { 50: '#241d0c', 200: '#4d3d14', 700: '#e0b34a', 800: '#ebc463', 900: '#f5d68a' },
  // softer than the revenue green, so "up" deltas don't read as money
  emerald: { 50: '#132119', 500: '#5fbf80', 600: '#7fc79a', 800: '#a6dcb8' },
  green: { 500: labs.signal },
  violet: { 50: '#1c1830', 200: '#3b3266', 500: '#9a88e6', 700: '#b3a4f0' },
};

/** Raw values for recharts, MapLibre markers and inline SVGs. */
export const chart = {
  revenue: labs.signal,
  visitors: colors.visitors,
  visitorsLine: '#c4c6c1',
  grid: stone[200],
  tick: labs.faint,
  cursor: 'rgba(242,242,240,0.04)',
  dotRing: labs.surface,
  logoBg: labs.surface2,
};
