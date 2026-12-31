import 'blockly/blocks';
import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import * as de from 'blockly/msg/de';
import * as en from 'blockly/msg/en';
import * as fr from 'blockly/msg/fr';
import * as it from 'blockly/msg/it';
import { pythonGenerator } from 'blockly/python';
import { el } from '../../../gemeinsam/plugin/element.js';
import { runPlugin } from '../../../gemeinsam/plugin/sitzung.js';
import { textsFor } from '../../../gemeinsam/plugin/sprache.js';
import { answerOf, fits } from './answer.js';
import { run } from './run.js';
import { TEXTS } from './texts.js';
import { toolbox } from './toolbox.js';

const MAX_OUTPUT_CHARS = 10_000;

const host = document.getElementById('app');

// Blocklys Dialoge schliessen mit einem Formular, und Formulare sperrt tech-exam.
document.addEventListener('click', event => {
  const button = event.target.closest('.blocklyDialog button');
  if (!button) return;
  event.preventDefault();
  button.closest('dialog').close(button.value);
});

function start({ settings, answer, starter, locale }, changed) {
  const texts = textsFor(TEXTS, locale);
  Blockly.setLocale(textsFor({ de, en, fr, it }, locale));
  for (const [name, text] of Object.entries(texts.categories)) Blockly.Msg[`CATEGORY_${name}`] = text;

  const generator = settings.code === 'javascript' ? javascriptGenerator : pythonGenerator;
  const blocks = el('div', { className: 'blocks' });
  const runButton = el('button', { type: 'button', className: 'run', onclick: () => (stop === null ? begin() : end()) }, texts.run);
  const output = el('pre', { attributes: { 'aria-live': 'polite', 'aria-label': texts.output } });
  const code = el('pre');
  host.replaceChildren(blocks, runButton, el('h2', {}, texts.output), output);
  if (settings.code !== 'none') host.append(el('h2', {}, texts.code), code);

  const workspace = Blockly.inject(blocks, {
    toolbox,
    media: 'media/',
    sounds: false,
    trashcan: true,
    zoom: { controls: true, wheel: false },
    move: { wheel: true },
  });
  const { save, load } = Blockly.serialization.workspaces;
  const given = answer ?? starter?.data;
  if (given) load(given, workspace);
  workspace.scrollCenter();
  let last = JSON.stringify(save(workspace));
  code.textContent = generator.workspaceToCode(workspace);

  const read = () => answerOf(save(workspace), generator.workspaceToCode(workspace));

  workspace.addChangeListener(event => {
    if (event.isUiEvent || workspace.isDragging()) return;
    const now = JSON.stringify(save(workspace));
    // Auch das Laden meldet Blockly, und zwar erst nachher.
    if (now === last) return;
    if (!fits(read())) return workspace.undo(false);
    last = now;
    code.textContent = generator.workspaceToCode(workspace);
    changed();
  });

  // --- Ausführen ---

  let stop = null;

  function end() {
    stop?.();
    stop = null;
    runButton.textContent = texts.run;
  }

  function print(text) {
    if (output.textContent.length + text.length < MAX_OUTPUT_CHARS) return output.append(`${text}\n`);
    output.append(texts.tooLong);
    end();
  }

  function begin() {
    output.textContent = '';
    runButton.textContent = texts.stop;
    stop = run(javascriptGenerator.workspaceToCode(workspace), {
      print,
      ask: (text, reply) => Blockly.dialog.prompt(text, '', input => reply(input ?? '')),
      done(isFailed) {
        end();
        if (isFailed) output.append(texts.failed);
      },
    });
  }

  return {
    read,
    lock(locked) {
      // Übernimmt auch, was in einem Feld gerade getippt wird.
      Blockly.hideChaff();
      workspace.setIsReadOnly(locked);
      workspace.getToolbox().setVisible(!locked);
      Blockly.svgResize(workspace);
    },
    stop() {
      end();
      workspace.dispose();
    },
  };
}

runPlugin(start);
