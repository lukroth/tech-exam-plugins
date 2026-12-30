/** Liegt beim Bau im Ordner `ts/` des Simulators; siehe `bauen.mjs`. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = import.meta.dirname;

/** Was das Plugin nicht braucht: Export nach KiCad und SPICE, ZIP, die Tests des Simulators. */
const UNUSED = /\/(KicadExporter|SpiceExporter|ZipWriter|TestManager)$/;
const withoutUnused = {
  name: 'ohne-unbenutztes',
  enforce: 'pre',
  resolveId: id => (UNUSED.test(id) ? '\0leer' : null),
  load: id => (id === '\0leer' ? 'export const exportKicadProject = null, makeZip = null, exportSpiceNetlist = null, TestManager = {};' : null),
};

/** Die Schrift mit den Symbolen steckt im Stylesheet, und nur als woff2: Andere Formate erlaubt tech-exam nicht. */
const embeddedFont = {
  name: 'schrift',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('fontello.css')) return null;
    const data = readFileSync(join(root, 'public/circuitjs/font/fontello.woff2')).toString('base64');
    return code.replace(/src:\s*url\('[^']*\.eot\?\d+'\);\s*src:[^;]*;/, `src: url('data:font/woff2;base64,${data}') format('woff2');`);
  },
};

export default {
  root,
  base: './',
  publicDir: false,
  plugins: [withoutUnused, embeddedFont],
  build: {
    outDir: 'out',
    target: 'es2022',
    assetsInlineLimit: 1e6,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: {
      input: join(root, '../../src/app.js'),
      output: {
        // Sonst über hundert einzelne Dateien.
        codeSplitting: false,
        entryFileNames: 'app.js',
        assetFileNames: 'app[extname]',
        // Der Simulator erkennt Bauteile am Namen ihrer Klasse.
        minify: { mangle: { keepNames: { class: true, function: true } } },
      },
    },
  },
};
