/**
 * Die Schnittstelle zwischen tech-exam und einem Editor: was die Plattform von
 * ihm verlangt, gleich was dahinter steckt.
 *
 * Ohne jeden Import, auch keinen Typ-Import: Die Datei muss für sich allein
 * lesbar und benutzbar sein.
 */
/** Eine Antwort: `data` versteht nur der Editor, `text` liest auch ein Mensch. */
export interface EditorAnswer {
    data: unknown;
    text: string;
    /** Fertig oder angefangen; fehlt es, weiss der Editor es nicht. */
    complete?: boolean;
}
/** Eine Textdatei neben der Antwort, mit ihrem Pfad im Arbeitsbereich. */
export interface EditorFile {
    name: string;
    content: string;
}
/**
 * Wofür der Editor offen ist.
 *
 * `edit`: Lernende arbeiten. `view`: gesperrt, nur ansehen. `grade`: jemand
 * sieht eine Abgabe an. `solution`: die Musterlösung. In diesen beiden lässt sich
 * ausprobieren; was dabei entsteht, gilt nicht als Antwort.
 */
export type EditorView = 'edit' | 'view' | 'grade' | 'solution';
/** Einstellungen der Aufgabe für diesen Editor: reines JSON, das nur er versteht. */
export type EditorSetup = Readonly<Record<string, unknown>>;
/** Was ein Editor kann. Wer etwas nicht kann, sagt es hier, statt es still zu übergehen. */
export interface EditorCapabilities {
    /** Führt Programme aus: `run`, `stop` und `clearOutput` sind da. */
    run: boolean;
    /** Lässt sich sperren. */
    lock: boolean;
    /** Meldet jede Änderung von selbst. */
    changes: boolean;
}
/** Der Editor hat innert Frist nicht geantwortet. */
export declare class EditorTimeoutError extends Error {
    constructor();
}
/** Was die Plattform von einem eingehängten Editor verlangt. */
export interface EditorHandle {
    readonly capabilities: EditorCapabilities;
    /**
     * Stellt ihn auf eine Aufgabe ein. Rührt die Antwort nicht an, und nichts
     * bleibt von der vorigen Aufgabe stehen: `setup` ist immer vollständig.
     *
     * Eine neue Aufgabe bringt `configure` und `load`, in beliebiger Reihenfolge,
     * und jedes kann allein nochmals kommen. Wer schon beim `load` startet, muss
     * ein späteres `configure` deshalb noch übernehmen.
     */
    configure: (setup: EditorSetup, view: EditorView) => void;
    /**
     * Ersetzt die ganze Antwort samt Dateien; die der vorigen Aufgabe sind danach
     * weg. `null`: noch keine Antwort, also von vorn — mit der Vorgabe der
     * Aufgabe, wenn der Editor eine kennt, sonst leer.
     */
    load: (answer: EditorAnswer | null, files: readonly EditorFile[] | null) => void;
    /**
     * Die Antwort, wie sie jetzt dasteht. Wirft `EditorTimeoutError`, wenn der
     * Editor nicht antwortet; `timeoutMs` setzt die Geduld herunter oder herauf.
     */
    read: (options?: {
        timeoutMs?: number;
    }) => Promise<EditorAnswer>;
    /**
     * Hält ein laufendes Programm an und liest dann, mit mehreren Anläufen. Ohne
     * `run` dasselbe wie `read`.
     *
     * Der Weg für jede Stelle, die den Stand *braucht* — Aufgabenwechsel,
     * Abschliessen, Beenden durch die Lehrperson. Wirft `EditorTimeoutError`,
     * wenn der Editor auch nach dem letzten Anlauf stumm bleibt.
     */
    stopAndRead: () => Promise<EditorAnswer>;
    /** Sperrt die Eingabe oder gibt sie frei. Wirkt nur, wo `capabilities.lock` gilt. */
    setReadOnly: (readOnly: boolean) => void;
    /**
     * Hat er sich je gemeldet? Wenn nicht, ist er gar nicht geladen und hält
     * auch keine Arbeit, die beim Verlassen der Aufgabe verloren ginge.
     */
    hasResponded: () => boolean;
    /**
     * Setzt den Fokus in den Editor — für Tastatur und Vorlesehilfe, die ihn
     * sonst erst hinter allen Aufgaben fänden.
     */
    focus: () => void;
    run?: () => void;
    stop?: () => void;
    /** Räumt die Ausgabe der vorigen Aufgabe weg, ohne die Antwort anzurühren. */
    clearOutput?: () => void;
}
/** Was ein Lauf ohne Oberfläche hinterlässt. */
export type ProgramRun = {
    ok: true;
    output: string;
    error: string;
} | {
    ok: false;
    output: string;
    error: string;
    reason: 'timeout' | 'unreachable';
};
/** Warum ein Editor nicht läuft. Bei `too_large` läuft er; nur seine letzte Antwort wurde nicht übernommen. */
export type EditorFailure = {
    reason: 'timeout' | 'unreachable' | 'too_large';
} | {
    reason: 'error';
    message: string;
};
/** Was ein Editor von sich aus meldet, wenn `capabilities.changes` gilt. */
export interface EditorEvents {
    onChange?: (answer: EditorAnswer) => void;
    onStarted?: () => void;
    onFailure?: (failure: EditorFailure) => void;
}
/** Was ein Plugin beim Start vorfindet. */
export interface TechExamContext {
    /** Die Einstellungen der Aufgabe, zu den Feldern aus `plugin.json`. */
    settings: EditorSetup;
    /** Womit die Aufgabe beginnt, solange es keine Antwort gibt. `null`: leer. */
    starter: EditorAnswer | null;
    /** Die gespeicherte Antwort: `data` von `saveAnswer`. `null`: noch keine. */
    answer: unknown;
    /**
     * `exam`: Lernende arbeiten. `preview`: die Lehrperson probiert die Aufgabe
     * aus. `review`: jemand sieht eine Abgabe an. `solution`: die Musterlösung.
     * In diesen beiden lässt sich ausprobieren wie sonst, gespeichert wird nichts.
     */
    mode: 'exam' | 'preview' | 'review' | 'solution';
    /** Eingaben sind gesperrt. Ändert sich im Lauf, siehe `onReadOnly`. */
    readOnly: boolean;
    /** Das Plugin füllt den ganzen Bildschirm. Ändert sich im Lauf, siehe `onFullscreen`. */
    fullscreen: boolean;
    /** Die Sprache der Oberfläche, etwa `de`. */
    locale: string;
    /** Was später zu dieser Fassung der Schnittstelle dazukam. Fehlt ein Name, gibt es das hier nicht. */
    capabilities: readonly string[];
}
/** `window.TechExam`: was ein Plugin benutzen darf. */
export interface TechExamApi extends Readonly<TechExamContext> {
    /** Startet das Plugin. Wirft `start`, gilt es als nicht gestartet. */
    onInit: (start: (context: TechExamContext) => void) => void;
    /**
     * Meldet die ganze Antwort, bei jeder Änderung. `text` ist dieselbe Antwort,
     * wie ein Mensch sie liest; ohne ihn sieht die Lehrperson nur Daten. Auch bei
     * `review` und `solution`: Daran sieht tech-exam, dass nicht mehr das Original dasteht.
     */
    saveAnswer: (data: unknown, options: {
        text: string;
        complete?: boolean;
    }) => void;
    /**
     * Wer verzögert speichert, gibt hier den Stand von jetzt zurück. Gefragt wird
     * vor dem Abschliessen, wenn die Eingabe schon gesperrt sein kann. Die Antwort
     * muss sofort dastehen, ein Promise gilt nicht.
     */
    onRequestAnswer: (read: () => EditorAnswer) => void;
    /** Abgabe oder Zeitende: Eingaben sperren oder wieder freigeben. */
    onReadOnly: (change: (readOnly: boolean) => void) => void;
    onFullscreen: (change: (fullscreen: boolean) => void) => void;
}
