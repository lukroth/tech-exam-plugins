#!/usr/bin/env node
/**
 * Baut `dist/` aus `src/`:
 *
 *     node plugins/sql-abfragen/bauen.mjs
 */
import { buildPlugin } from '../../gemeinsam/bauen.mjs';

await buildPlugin(import.meta.dirname, {
  scripts: ['app.js', 'worker.js'],
  copy: { 'sql.js/dist/sql-wasm-browser.wasm': 'sqlite.wasm' },
});
