/**
 * Personal theme: CHAFFY LABS colours (dark ground, green for revenue). The per-mode values the dashboard
 * uses live in personal.css; this palette is the reference for the dark one.
 *
 * The whole theme lives in three personal files so upstream merges don't conflict:
 * - this file: the palette, read by tailwind.personal.js
 * - tailwind.personal.js: extends upstream's tailwind.config.js (selected in postcss.config.js)
 * - personal.css: CSS variables, and overrides for upstream's hard-coded colours (charts, logo, live map)
 * Upstream components stay untouched.
 */

export const labs = {
  bg: "#0e0f0e",
  surface: "#151715",
  surface2: "#1b1d1b",
  fg: "#f2f2f0",
  muted: "#9a9c98",
  faint: "#5f625e",
  line: "#2a2d2a",
  signal: "#39d353",
  visitors: "#a3a6a0",
  visitorsLine: "#c4c6c1",
  g1: "#0e4429",
  g2: "#006d32",
  g3: "#26a641",
};
