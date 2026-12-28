#!/usr/bin/env node
/**
 * Prüft Plugins und nennt ihre Prüfsumme:
 *
 *     node werkzeug/pruefen.mjs <ordner> …
 */
import { LIMITS, readPackage } from './paket.mjs';

const folders = process.argv.slice(2);
if (folders.length === 0) throw new Error('Aufruf: node werkzeug/pruefen.mjs <ordner> …');

for (const folder of folders) {
  const { problems, bytes, sha256 } = readPackage(folder);
  if (problems.length > 0) {
    console.error(`${folder}: nicht in Ordnung`);
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exitCode = 1;
    continue;
  }
  console.log(`${folder}: in Ordnung, ${bytes} Bytes, Prüfsumme ${sha256}`);
  if (bytes >= LIMITS.packageWarningBytes)
    console.log('  Gross: tech-exam weist Lehrpersonen darauf hin, dass der Start mit einer ganzen Klasse länger dauern kann.');
}
