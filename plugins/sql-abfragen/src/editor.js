import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { sql, SQLite } from '@codemirror/lang-sql';
import { bracketMatching, HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { Compartment, EditorState, Prec } from '@codemirror/state';
import { drawSelection, EditorView, keymap, lineNumbers } from '@codemirror/view';
import { tags } from '@lezer/highlight';
import { MAX_SQL_CHARS } from './answer.js';

const COLOURS = HighlightStyle.define([
  { tag: tags.keyword, color: '#1d4ed8', fontWeight: '600' },
  { tag: [tags.string, tags.special(tags.string)], color: '#15803d' },
  { tag: [tags.number, tags.bool, tags.null], color: '#b45309' },
  { tag: tags.comment, color: '#6b7280', fontStyle: 'italic' },
]);

/** Der Texteditor. Vorschläge macht er mit Absicht keine: Das Schreiben ist die Aufgabe. */
export function createSqlEditor({ parent, doc, label, onChange, onRun }) {
  const editable = new Compartment();
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        lineNumbers(),
        history(),
        drawSelection(),
        bracketMatching(),
        sql({ dialect: SQLite }),
        syntaxHighlighting(COLOURS),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ 'aria-label': label, autocapitalize: 'off', spellcheck: 'false' }),
        EditorState.changeFilter.of(({ newDoc, docChanged }) => !docChanged || newDoc.length <= MAX_SQL_CHARS),
        EditorView.updateListener.of(update => {
          if (update.docChanged) onChange();
        }),
        Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (onRun(), true) }])),
        keymap.of([...defaultKeymap, ...historyKeymap]),
        editable.of([]),
      ],
    }),
  });
  return {
    text: () => view.state.doc.toString(),
    lock: locked => view.dispatch({ effects: editable.reconfigure(locked ? [EditorState.readOnly.of(true), EditorView.editable.of(false)] : []) }),
    destroy: () => view.destroy(),
  };
}
