#!/usr/bin/env node
/**
 * Baut `dist/` und `grader.js` aus `src/`:
 *
 *     node plugins/netzwerke/bauen.mjs
 */
import { buildPlugin } from '../../gemeinsam/bauen.mjs';

await buildPlugin(import.meta.dirname, { grader: 'grade.js' });
