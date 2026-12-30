#!/usr/bin/env node
/**
 * Baut `dist/` und `grader.js` aus `src/`:
 *
 *     node plugins/automaten/bauen.mjs
 *
 * Den Editor von WebWriter passt es dabei an. Passt eine Stelle nach einer
 * neuen Fassung nicht mehr, bricht der Bau ab, statt sie wegzulassen.
 */
import { readFileSync } from 'node:fs';
import { buildPlugin } from '../../gemeinsam/bauen.mjs';

const LANGUAGES = /[\\/]generated[\\/](?:de|de-CH|en|fr|it|locale-codes)\.[jt]s$/;

/** Datei → [bisher, neu], jedes genau einmal. */
const PATCHES = [
  {
    // Mit dem Finger endete jedes Ziehen sofort: Das Ereignis kam auch von den Teilen der Zeichnung.
    file: /@webwriter[\\/]widget[\\/]gesture\.js$/,
    changes: [
      [
        'surface.addEventListener("lostpointercapture", (event) => own(event) &&',
        'surface.addEventListener("lostpointercapture", (event) => own(event) && event.target === surface &&',
      ],
    ],
  },
  {
    // Vollbild hat tech-exam selbst, und Testfälle gibt eine Aufgabe hier keine vor.
    file: /automaton[\\/]src[\\/]components[\\/]top-menu\.styles\.ts$/,
    changes: [['css`', 'css`\n    .topmenu__button_group:nth-child(1), .topmenu__button_group:nth-child(3) { display: none; }\n']],
  },
  {
    // Sonst ist das Auswahlfeld für das Zeichen so schmal, dass man es nicht sieht.
    file: /automaton[\\/]src[\\/]components[\\/]editing-bar\.styles\.ts$/,
    changes: [['min-width: 40px;', 'min-width: 4.25rem;']],
  },
  {
    // Lernende heissen hier du.
    file: /automaton[\\/]localization[\\/]generated[\\/]de-CH\.ts$/,
    changes: [
      ['Bitte beheben Sie die folgenden', 'Bitte behebe die folgenden'],
      ['Wählen Sie einen Zug:', 'Wähle einen Zug:'],
      ['Versuchen Sie einen anderen Pfad.', 'Versuche einen anderen Pfad.'],
    ],
  },
];

const adapt = {
  name: 'anpassen',
  setup(build) {
    for (const { file, changes } of PATCHES) {
      build.onLoad({ filter: file }, ({ path }) => {
        let contents = readFileSync(path, 'utf8');
        for (const [from, to] of changes) {
          if (contents.split(from).length !== 2) throw new Error(`${path}: «${from}» kommt nicht genau einmal vor`);
          contents = contents.replace(from, () => to);
        }
        return { contents, loader: path.endsWith('.ts') ? 'ts' : 'js' };
      });
    }
    // Gezeichnet wird als SVG. WebGL gibt es nicht überall, und es ist gross.
    build.onResolve({ filter: /^@webwriter\/widget\/scene\/pixi$/ }, () => ({ path: 'pixi', namespace: 'leer' }));
    build.onLoad({ filter: /.*/, namespace: 'leer' }, () => ({ contents: 'export class PixiScene {}' }));
    build.onLoad({ filter: /[\\/]scene[\\/]webgl\.js$/ }, () => ({ contents: 'export const webglAvailable = () => false;' }));
    build.onLoad({ filter: /[\\/]generated[\\/][\w-]+\.[jt]s$/ }, ({ path }) =>
      LANGUAGES.test(path) ? undefined : { contents: 'export const templates = {};' },
    );
  },
};

await buildPlugin(import.meta.dirname, {
  grader: 'grade.js',
  bundling: {
    conditions: ['browser', 'import'],
    loader: { '.svg': 'dataurl' },
    target: 'es2022',
    tsconfigRaw: { compilerOptions: { experimentalDecorators: false, useDefineForClassFields: false } },
    plugins: [adapt],
  },
});
