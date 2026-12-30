import { el } from '../../../gemeinsam/plugin/element.js';
import { cellText } from './answer.js';

/** So viele Zeilen zeichnet die Seite; mehr macht ein Tablet langsam. */
const SHOWN_ROWS = 200;

const cell = value => el('td', { className: value === null ? 'null' : typeof value === 'number' ? 'number' : '' }, cellText(value));

function tableOf({ columns, rows, truncated }, texts) {
  const notes = [texts.rows(truncated ? rows.length + '+' : rows.length)];
  if (truncated) notes.push(texts.truncated);
  if (rows.length > SHOWN_ROWS) notes.push(`1–${SHOWN_ROWS}`);
  return [
    el(
      'div',
      { className: 'scroll', tabIndex: 0 },
      el(
        'table',
        {},
        el('thead', {}, el('tr', {}, ...columns.map(name => el('th', { scope: 'col' }, name)))),
        el('tbody', {}, ...rows.slice(0, SHOWN_ROWS).map(row => el('tr', {}, ...row.map(cell)))),
      ),
    ),
    el('p', { className: 'note' }, notes.join(' · ')),
  ];
}

export const titled = (title, table, texts) => el('section', {}, el('h3', {}, title), ...tableOf(table, texts));

/** Die Übersicht der Tabellen, jede zum Aufklappen. */
export function schemaOf(tables, texts, onShow) {
  return tables.map(table =>
    el(
      'details',
      { open: tables.length <= 6 },
      el('summary', {}, table.name),
      el(
        'ul',
        {},
        ...table.details.map(({ name, type, isKey, references }) =>
          el(
            'li',
            {},
            el('span', { className: isKey ? 'column key' : 'column' }, name),
            el('span', { className: 'type' }, [type, isKey && texts.key, references && `→ ${references.table}`].filter(Boolean).join(' ')),
          ),
        ),
      ),
      el('button', { type: 'button', className: 'quiet', onclick: () => onShow(table) }, texts.show),
    ),
  );
}
