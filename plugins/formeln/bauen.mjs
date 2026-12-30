#!/usr/bin/env node
/**
 * Baut `dist/` und `grader.js` aus `src/`:
 *
 *     node plugins/formeln/bauen.mjs
 */
import { buildPlugin } from '../../gemeinsam/bauen.mjs';

const FONTS = [
  'AMS-Regular',
  'Caligraphic-Bold',
  'Caligraphic-Regular',
  'Fraktur-Bold',
  'Fraktur-Regular',
  'Main-Bold',
  'Main-BoldItalic',
  'Main-Italic',
  'Main-Regular',
  'Math-BoldItalic',
  'Math-Italic',
  'SansSerif-Bold',
  'SansSerif-Italic',
  'SansSerif-Regular',
  'Script-Regular',
  'Size1-Regular',
  'Size2-Regular',
  'Size3-Regular',
  'Size4-Regular',
  'Typewriter-Regular',
].map(name => `fonts/KaTeX_${name}.woff2`);

await buildPlugin(import.meta.dirname, {
  copy: Object.fromEntries(['mathlive-fonts.css', ...FONTS].map(file => [`mathlive/${file}`, file])),
  grader: 'grade.js',
});
