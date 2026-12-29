/** Baut `app.js`. `bauen.mjs` legt diese Datei zum Editor, dort läuft sie. */
import { defineConfig } from 'vite';
import { workerSourcePlugin } from './vite-worker-source.js';

export default defineConfig({
  publicDir: false,
  plugins: [workerSourcePlugin('src/pyodide-worker.ts')],
  build: {
    outDir: 'plugin',
    lib: { entry: 'src/app.js', formats: ['es'], fileName: () => 'app.js' },
    rollupOptions: { output: { codeSplitting: false } },
  },
});
