# Building a plugin

[tech-exam.ch](https://tech-exam.ch) is a platform for school exams. A plugin adds another editor to it: students solve the task in the plugin, and tech-exam stores the answer, locks it after submission and shows it to the teacher for grading. This is the short version; the [German guide](anleitung.md) covers everything.

**Status: preview.** The interface may still change, and tech-exam.ch does not accept your own plugins yet.

## Your first plugin

You need [Node](https://nodejs.org) 24 or later and a clone of this repository.

```bash
npm ci
cp -r vorlage ../my-plugin
node werkzeug/pruefen.mjs ../my-plugin
```

`pruefen.mjs` checks the files. You cannot try the plugin out yet: `werkzeug/probe.mjs` needs the address tech-exam serves its helper library from. It will be listed here once tech-exam.ch accepts plugins.

Then fill in `plugin.json`, add your name to `LICENSE`, push the folder to a public GitHub repository and add its address in tech-exam under “Settings → Question types and plugins”. Nothing is built for you: commit `dist/`.

## The files

- `plugin.json`: see the [schema](../schnittstelle/plugin.schema.json) and the [template](../vorlage/plugin.json). Unknown fields are errors. All texts are needed in German, English, French and Italian.
- `LICENSE`: the full text of the license named in `plugin.json`. Accepted licenses, file types and size limits are in [`grenzen.json`](../schnittstelle/grenzen.json).
- `dist/index.html`: the page that starts. Its first script must be the helper library, without `async`, `defer` or `type="module"`:

  ```html
  <script src="/_runtime/v1/techexam.js"></script>
  ```

## Talking to tech-exam

```js
const { TechExam } = window;

TechExam.onInit(({ settings, answer, starter, mode, readOnly, locale }) => {
  editor.load(answer ?? starter?.data ?? null);
  editor.lock(readOnly);
});
TechExam.onReadOnly(readOnly => editor.lock(readOnly));

// On every change, always the whole answer:
TechExam.saveAnswer(data, { text, complete });

// If you save after a pause, return the current state here, synchronously:
TechExam.onRequestAnswer(() => ({ data, text, complete }));
```

`data` is any JSON your plugin can restore itself from. `text` is the same answer for a human reader; teachers must be able to grade from it alone. An empty answer is `data: null` and `text: ''`. An answer may be 64,000 characters long, 20,000 of them for `text`; larger ones are not accepted. Types are in [`schnittstelle.d.ts`](../schnittstelle/schnittstelle.d.ts).

Lock the input when `readOnly` is set, so that nobody believes changes still count after the end. The submission itself is protected by tech-exam, which accepts nothing more after the end; an editor that cannot be locked still works.

The height follows your content. If the content has none of its own, such as a canvas, give it a fixed one in CSS.

## Rules

- Only `saveAnswer` keeps anything. `localStorage`, `sessionStorage` and cookies work but are empty after a reload; there is no `indexedDB`.
- A plugin loads its own files and from the servers named in `plugin.json`, nothing else. Load everything you need at the start.
- No windows, browser dialogs, downloads, embedded pages, camera, microphone or location. Do not rely on `navigator.clipboard`.
- Do not submit forms or rely on `submit`. Use a button with `type="button"` and `click`.
- Start workers from a `Blob`, as classic scripts. They load your files with `importScripts` and a full address, start no further workers, receive data as `ArrayBuffer` and compile WebAssembly themselves. There is no `SharedWorker`.
- Do not rely on `SharedArrayBuffer`. In Safe Exam Browser it exists on Windows and iPad, not on the Mac, and only with `needsSharedMemory: true`. Service workers are not available at all. If you block a worker until someone types something (`Atomics.wait`, for example for Python's `input()`), offer a second way: ask for the input before the run, or make the program wait asynchronously for a message. Check with `typeof SharedArrayBuffer`. If your plugin cannot do without it, say in its `description` that it does not run on a Mac; tech-exam does not tell teachers.
- A plugin learns nothing about the person, the exam or the points.

If you use other servers, `network` in `plugin.json` says which, when, what for, and whether answers are sent there. Teachers and students see this. Before the exam, students also read that the editor comes from your GitHub account and can see and send their answers to its tasks. Schools can allow all plugins, only reviewed ones, only certain ones or none.

## How long an interface lasts

`"schnittstelle": 1` is the number of the interface, independent of your plugin’s version. Additions keep the number. A new number appears only if something is removed or changes its meaning. The old one then keeps working after it is announced, but plugins using it can no longer be added; at least one full school year later it ends, and no new exams can use it. Submissions stay readable through their `text`. While this repository is a preview, `1` may still change.

## Submitting a plugin

Any plugin can be added in tech-exam. Those in the [directory](../verzeichnis) are marked as reviewed. To submit yours, add it in tech-exam and try it out in a task and an exam first, then create the entry in your fork and open a pull request with that one file:

```bash
node werkzeug/verzeichnis.mjs --neu account/name/folder
```

Someone then reads the code; merging approves the entry. It covers exactly one package, identified by its checksum, so each new version needs a new entry. You remain responsible for your plugin.
