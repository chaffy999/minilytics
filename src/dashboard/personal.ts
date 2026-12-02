// Personal theme: dark unless light was picked. Upstream follows the system until a choice is made; this
// runs before lib/theme.ts reads the choice (first import in main.tsx), and index.html paints to match.
import { loadPref, savePref } from './lib/prefs';

if (loadPref<string | null>('ml_theme', null) === null) savePref('ml_theme', 'dark');
