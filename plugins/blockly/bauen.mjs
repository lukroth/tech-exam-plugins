#!/usr/bin/env node
/**
 * Baut `dist/` aus `src/`:
 *
 *     node plugins/blockly/bauen.mjs
 */
import { buildPlugin } from '../../gemeinsam/bauen.mjs';

const MEDIA = [
  '1x1.gif',
  'delete-icon.svg',
  'dropdown-arrow.svg',
  'foldout-icon.svg',
  'pilcrow.png',
  'quote0.png',
  'quote1.png',
  'resize-handle.svg',
  'sprites.svg',
];

await buildPlugin(import.meta.dirname, {
  copy: Object.fromEntries(MEDIA.map(file => [`blockly/media/${file}`, `media/${file}`])),
  // Der Interpreter fragt nach Node; im Browser kommt es nie so weit.
  bundling: { external: ['vm'] },
});
