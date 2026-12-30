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

/** Datei → `changes`: [bisher, neu], jedes genau einmal. `words`: überall ersetzt. */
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
    changes: [
      [
        '.editing-bar__symbol + .editing-bar__symbol {',
        '.editing-bar .editing-bar__symbol sl-select { width: 4.75rem; }\n    .editing-bar__symbol + .editing-bar__symbol {',
      ],
    ],
  },
  {
    // Die Hilfe zeigt sonst auch auf die beiden ausgeblendeten Knöpfe und bei den übrigen daneben.
    file: /automaton[\\/]src[\\/]components[\\/]automaton-panels\.ts$/,
    changes: [
      [/<sl-tag size="small" class="help-overlay__fullscreen"[\s\S]*?<\/div>/, ''],
      [/<sl-tag size="small" style="top: 144px;right: 275px;"[\s\S]*?<\/div>/, ''],
      ['top:18px;right:275px', 'top:18px;right:175px'],
      ['top:28px;right:260px', 'top:28px;right:160px'],
      ['top: 55px;right: 80px;width: 190px', 'top: 55px;right: 30px;width: 240px'],
      ['top: 55px;right: 180px;width: 90px', 'top: 55px;right: 80px;width: 190px'],
    ],
  },
  {
    // Sonst verfolgt die Simulation eines NEA jeden Weg einzeln, und zwanzig Zeichen dauern Minuten.
    file: /automaton[\\/]src[\\/]components[\\/]automata[\\/]nfa\.ts$/,
    changes: [
      ['// Start with epsilon closure of initial node', 'const seen = new Set<string>();'],
      [
        'const { node, wordIndex, path } = queue.shift()!;',
        'const { node, wordIndex, path } = queue.shift()!;\n            if (seen.has(`${node.id} ${wordIndex}`)) continue;\n            seen.add(`${node.id} ${wordIndex}`);',
      ],
    ],
  },
  {
    // Ein Schritt zurück soll nicht auch den Ausschnitt verstellen.
    file: /automaton[\\/]src[\\/]components[\\/]graph\.ts$/,
    changes: [
      ['public loaded(): void {', 'private hasFitted = false;\n    public loaded(): void {'],
      [
        "void this._ac.updateComplete.then(() => this._ac.viewport.fit({ follow: 'none' }));\n    }\n\n    /** Something other",
        "if (this.hasFitted) return;\n        this.hasFitted = true;\n        void this._ac.updateComplete.then(() => this._ac.viewport.fit({ follow: 'none' }));\n    }\n\n    /** Something other",
      ],
    ],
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
  {
    file: /automaton[\\/]localization[\\/]generated[\\/]fr\.ts$/,
    changes: [
      ['Veuillez corriger', 'Corrige'],
      ['Double-cliquez ou faites', 'Double-clique ou fais'],
      ['Cliquez sur + ou faites-le', 'Clique sur + ou fais-le'],
      ['Choisissez', 'Choisis'],
      ['Essayez', 'Essaie'],
      ['Vérifiez', 'Vérifie'],
      ['Ajoutez', 'Ajoute'],
      ['Sélectionnez', 'Sélectionne'],
      ['Définissez', 'Définis'],
    ],
    words: { 'Passez en': 'Passe en', 'le nœud': 'l’état', nœud: 'état', Nœud: 'État', DFA: 'AFD', NFA: 'AFN', PDA: 'AP' },
  },
  {
    file: /automaton[\\/]localization[\\/]generated[\\/]it\.ts$/,
    changes: [],
    words: { 'un nodo': 'uno stato', nodo: 'stato', Nodo: 'Stato', Nodi: 'Stati' },
  },
];

const adapt = {
  name: 'anpassen',
  setup(build) {
    for (const { file, changes, words = {} } of PATCHES) {
      build.onLoad({ filter: file }, ({ path }) => {
        let contents = readFileSync(path, 'utf8');
        for (const [from, to] of changes) {
          const count = typeof from === 'string' ? contents.split(from).length - 1 : contents.match(new RegExp(from, 'g'))?.length;
          if (count !== 1) throw new Error(`${path}: «${from}» kommt nicht genau einmal vor`);
          contents = contents.replace(from, () => to);
        }
        for (const [from, to] of Object.entries(words)) {
          if (!contents.includes(from)) throw new Error(`${path}: «${from}» kommt nicht vor`);
          contents = contents.replaceAll(from, to);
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
