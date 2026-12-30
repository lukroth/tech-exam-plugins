# Building a plugin

[tech-exam.ch](https://tech-exam.ch) is a platform for school exams. A plugin adds another editor to it: students solve the task in the plugin, and tech-exam stores the answer, locks it after submission and shows it to the teacher for grading. This is the short version; the [German guide](anleitung.md) covers everything.

## Your first plugin

You need [Node](https://nodejs.org) 24 or later and a clone of this repository.

```bash
npm ci
cp -r vorlage ../my-plugin
node werkzeug/pruefen.mjs ../my-plugin
node werkzeug/probe.mjs ../my-plugin
```

`pruefen.mjs` checks the files. `probe.mjs` opens a test page at `http://localhost:4173` that runs your plugin and shows what it saves. The page is in German.

Then fill in `plugin.json`, replace the sample question and `grader.js` if your editor saves other data than the template, add your name to `LICENSE`, push the folder to a public GitHub repository and add its address in tech-exam under “Settings → Question types and plugins”. Nothing is built for you: commit `dist/`.

## The files

- `plugin.json`: see the [schema](../schnittstelle/plugin.schema.json) and the [template](../vorlage/plugin.json). Unknown fields are errors. All texts are needed in German, English, French and Italian.
- `LICENSE`: the full text of the license named in `plugin.json`. Accepted licenses, file types and size limits are in [`grenzen.json`](../schnittstelle/grenzen.json).
- `dist/index.html`: the page that starts. Its first script must be the helper library, without `async`, `defer` or `type="module"`:

  ```html
  <script src="/_runtime/v1/techexam.js"></script>
  ```

- `grader.js`: only if your plugin [grades answers itself](#grading-automatically).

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

Lock on `readOnly` only, not on `mode`: a submission (`review`) and the sample solution (`solution`) should stay editable, so that teachers can find out what is wrong and students can experiment with their returned work. Call `saveAnswer` there too. Nothing is saved, but it tells tech-exam that the original is no longer shown, and it offers to restore it.

The height follows your content. If the content has none of its own, such as a canvas, give it a fixed one in CSS.

## The sample question

Every plugin brings one to five finished questions with their solutions, in `examples` in `plugin.json`; tech-exam does not accept a plugin without one. Teachers add them to their question pool to see what the plugin can do.

1. Replace the template’s example as soon as your editor saves other data. Only your plugin understands `data`, so neither the tools here nor tech-exam notice if it no longer fits.
2. On the test page, build the starting point, then the solution, and copy each to `starter` and `solution`. The lower right of the page shows the answer in exactly this form. Use `null` for `starter` if the question begins empty. Reload the page and check both with «Beispiel laden».
3. After adding the plugin in tech-exam, add the example to your question pool, open it and choose “Show in plugin” next to the sample solution. If your plugin grades answers, then choose “Grade now”: **it must get full points.**

`settings` may only use fields with `scope: "task"`. Descriptions are Markdown without images. `data` must not be `null`, and the solution must differ from the starting point. Students can look up the settings and the starting point of a question, and the example with its solution is public in your repository.

## Grading automatically

By default, the teacher grades. To let your plugin do it, set `"grader": true` in `plugin.json` and put `grader.js` next to it. It runs by itself after submission.

```js
function grade(seed, answer, params, maxPoints) {
  // answer: the submitted `data`, or null if nothing was entered
  // params.key: the `data` of the sample solution, or null if there is none
  // params.settings: the settings of the question; params.text: the submitted `text`
  // seed: always 0 for plugins
  return { points: maxPoints }; // or { manual: true } to leave the answer to the teacher
}
```

You can add `feedback`, a text for the student, and `details`, partial points such as `{ carry: { points: 0, max: 1 } }` that only appear in the teacher’s statistics.

- Never put the solution into `feedback`. Students read it.
- Give points only where you are certain, otherwise return `{ manual: true }`. Your code is public.
- Evaluate `answer`, not `params.text`. Both come from the student’s device, and the text need not match the data.
- `grader.js` is a plain script without `import` or `export`. It runs on the server, without network access or browser functions, and has 1.5 seconds. It must return at once, not a promise.
- Node and browsers do not match the server in everything. It has no `Intl`, and `localeCompare` and `toLocaleString` ignore both language and options without an error. Compare texts as the template does, with `trim()` and `toLowerCase()`.
- If it fails, the submission stays without points for the teacher to grade. Teachers can always change the points.

To try it out, paste the content of `grader.js` into a question that uses your plugin, as its grading function, and choose “Grade now” in the preview. Teachers can write their own function with the same arguments in the same place; it then replaces yours. Describe the form of `data` in your README so that they can.

## Rules

- Only `saveAnswer` keeps anything. `localStorage`, `sessionStorage` and cookies work but are empty after a reload; there is no `indexedDB`.
- A plugin loads its own files and from the servers named in `plugin.json`, nothing else. Load everything you need at the start.
- No windows, browser dialogs, downloads, embedded pages, camera, microphone or location. Do not rely on `navigator.clipboard`.
- Do not submit forms or rely on `submit`. Use a button with `type="button"` and `click`.
- Start workers from a `Blob`, as classic scripts. Do not revoke the blob URL before the first message from the worker has arrived: the older browser in Safe Exam Browser 3.8 for Windows (Chrome 121) would not start it. They load your files with `importScripts` and a full address, start no further workers, receive data as `ArrayBuffer` and compile WebAssembly themselves. There is no `SharedWorker`.
- Do not rely on `SharedArrayBuffer`. In Safe Exam Browser it exists on Windows and iPad, not on the Mac, and only with `needsSharedMemory: true`. Service workers are not available at all. If you block a worker until someone types something (`Atomics.wait`, for example for Python's `input()`), offer a second way: ask for the input before the run, or make the program wait asynchronously for a message. Check with `typeof SharedArrayBuffer`. If your plugin cannot do without it, say in its `description` that it does not run on a Mac; tech-exam does not tell teachers.
- A plugin learns nothing about the person, the exam or the points.

If you use other servers, `network` in `plugin.json` says which, when, what for, and whether answers are sent there. Teachers and students see this. Before the exam, students also read that the editor comes from your GitHub account and can see and send their answers to its tasks. Schools can allow all plugins, only reviewed ones, only certain ones or none.

## How long an interface lasts

`"schnittstelle": 1` is the number of the interface, independent of your plugin’s version. Additions keep the number. A new number appears only if something is removed or changes its meaning. The old one then keeps working after it is announced, but plugins using it can no longer be added; at least one full school year later it ends, and no new exams can use it. Submissions stay readable through their `text`.

## Submitting a plugin

Any plugin can be added in tech-exam. Those in the [directory](../verzeichnis) are marked as reviewed. To submit yours, add it in tech-exam and try it out in a task and an exam first, including your sample question, then create the entry in your fork and open a pull request with that one file:

```bash
node werkzeug/verzeichnis.mjs --neu account/name/folder
```

Someone then looks at the code and the sample question; merging approves the entry. It covers exactly one package, identified by its checksum, so each new version needs a new entry. You remain responsible for your plugin.
