import initSqlJs from 'sql.js/dist/sql-wasm-browser.js';
import { execute, inspect } from './database.js';

/** Die erste Nachricht bringt SQLite als Bytes, jede weitere einen Auftrag. */
let ready;

self.onmessage = async ({ data }) => {
  if (data.wasm !== undefined) {
    ready = initSqlJs({ wasmBinary: data.wasm });
    await ready;
    self.postMessage({ ready: true });
    return;
  }
  const { id, setup, sql } = data;
  try {
    const SQL = await ready;
    self.postMessage({ id, result: sql === undefined ? inspect(SQL, setup) : execute(SQL, setup, sql) });
  } catch (error) {
    self.postMessage({ id, result: { error: String(error?.message ?? error), results: [], tables: [] } });
  }
};
