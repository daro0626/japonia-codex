import { allWords, lessonFor, wordKey } from './course/index.js';
import { tracks } from './scripts.js';
import { strokes } from './strokes.js';
import { cashCases, ramenCases, trainCases } from './games.js';

const DB = 'akari-cho-codex';
const BACKUP_KEY = `${DB}:backup`;
const VERSION = 1;

export function initialState() {
  return {
    version: VERSION, revision: 0, settings: { pace: 'standard', track: 'hiragana', focusOnly: false, audioOverride: true, showReadings: false },
    days: {}, units: {}, seen: {}, saved: [], events: [], notes: [], games: {}, session: null,
  };
}

const dict = object => object !== null && typeof object === 'object' && !Array.isArray(object);
const ownRecord = (obj, key) => Object.hasOwn(obj, key) ? obj[key] : undefined;
const validWords = new Set(allWords.map(wordKey));
const gameCounts = {cash:cashCases.length,ramen:ramenCases.length,train:trainCases.length};
const checkDay = value => Number.isInteger(value) && value >= 1 && value <= 30;

export function parseBackup(text) {
  if (text.length > 4_000_000) throw Error('Plik kopii jest za duży.');
  const parsed = JSON.parse(text);
  if (!dict(parsed)) throw Error('Nieznany format kopii postępu.');
  const state = parsed.format === 'akari-progress' ? parsed.progress : parsed;
  if (!dict(state) || state.version !== VERSION || !Number.isInteger(state.revision) || state.revision < 0 || !dict(state.settings)) throw Error('Nieznany format kopii postępu.');
  const result = initialState();
  result.revision = state.revision;
  for (const [setting, values] of Object.entries({ pace: ['short','standard','long'], track: ['hiragana','katakana','kanji'], focusOnly: [true,false], audioOverride: [true,false], showReadings: [true,false] })) {
    const value = state.settings[setting];
    if (!values.includes(value)) throw Error('Kopia zawiera nieznane ustawienie.');
    result.settings[setting] = value;
  }
  for (const field of ['days','units','seen','games']) {
    if (!dict(state[field])) throw Error('Kopia nie zawiera wszystkich danych.');
  }
  for (const [day, value] of Object.entries(state.days)) {
    if (!/^(?:[1-9]|[12]\d|30)$/.test(day) || !dict(value) || !['done','skipped'].includes(value.status) || !Number.isFinite(value.at)) throw Error('Kopia zawiera niepoprawny dzień kursu.');
    result.days[day] = value;
  }
  for (const [key, value] of Object.entries(state.units)) {
    if (!/^(?:word|script|lesson|game):.{1,160}$/u.test(key) || !dict(value) || !Number.isInteger(value.hits) || value.hits < 0 || value.hits > 3 ||
      !Number.isInteger(value.stage) || value.stage < 0 || value.stage > 4 || !Array.isArray(value.variants) || value.variants.some(entry => typeof entry !== 'string') ||
      ![value.last, value.due ?? 0].every(Number.isFinite)) throw Error('Kopia zawiera niepoprawną kolejkę powtórek.');
    result.units[key] = value;
  }
  for (const [key, at] of Object.entries(state.seen)) {
    if (!key.startsWith('word:') || !Number.isFinite(at)) throw Error('Kopia zawiera niepoprawny album.');
    result.seen[key] = at;
  }
  for (const [key, value] of Object.entries(state.games)) {
    if (!['cash','ramen','train'].includes(key) || !Number.isInteger(value) || value < 0) throw Error('Kopia zawiera niepoprawny zapis gry.');
    result.games[key] = value;
  }
  if (!Array.isArray(state.saved) || state.saved.some(key => typeof key !== 'string' || !key.startsWith('word:'))) throw Error('Kopia zawiera niepoprawne ulubione.');
  result.saved = [...new Set(state.saved)];
  if (!Array.isArray(state.notes) || !Array.isArray(state.events)) throw Error('Kopia nie zawiera historii.');
  result.notes = state.notes.filter(note => dict(note) && typeof note.answer === 'string' && typeof note.prompt === 'string' && Number.isFinite(note.at)).slice(-200);
  result.events = state.events.filter(event => dict(event) && typeof event.key === 'string' && Number.isFinite(event.at));
  if (state.session != null) {
    if (!validateSession(state.session)) throw Error('Kopia zawiera niepoprawny punkt wznowienia.');
    result.session = state.session;
  }
  return result;
}

function validateSession(session) {
  if (!dict(session) || !checkDay(session.day) || !['lesson','review','placement'].includes(session.mode) || !Array.isArray(session.tasks) ||
    !Number.isInteger(session.index) || session.index < 0 || session.index >= session.tasks.length || session.tasks.length > 48) return false;
  if (session.feedback != null) {
    const { outcome, message, entry } = session.feedback;
    if (!['correct','incorrect','unknown','self'].includes(outcome) || typeof message !== 'string' ||
      (entry != null && (!dict(entry) || typeof entry.ja !== 'string' || typeof entry.pl !== 'string'))) return false;
  }
  return session.tasks.every(task => {
    if (!dict(task) || typeof task.id !== 'string' || (task.day != null && !checkDay(task.day))) return false;
    switch (task.kind) {
      case 'learn': case 'dialogue': case 'mission': case 'speak': case 'culture': return true;
      case 'word': return validWords.has(task.word) && [0,1,2].includes(task.side);
      case 'words': return Array.isArray(task.words) && task.words.every(key=>validWords.has(key));
      case 'listen': case 'type': case 'build': return Number.isInteger(task.index) && Boolean(lessonFor(task.day ?? session.day).drills[task.index]);
      case 'write': return Object.hasOwn(tracks,task.track) && typeof task.chars === 'string' && task.chars.length >= 1 && task.chars.length <= 12 && [...task.chars].every(char=>Object.hasOwn(strokes,char));
      case 'script-review': return tracks[task.track]?.items?.some(item=>item.char===task.char) ?? false;
      case 'game-review': return Object.hasOwn(gameCounts,task.game) && Number.isInteger(task.case) && task.case >= 0 && task.case < gameCounts[task.game];
      default: return false;
    }
  });
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) return reject(Error('IndexedDB jest niedostępny.'));
    const request = indexedDB.open(DB, VERSION);
    request.onupgradeneeded = () => request.result.createObjectStore('state');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(Error('Magazyn jest zablokowany.'));
  });
}

function fetchState(database) {
  return new Promise((resolve, reject) => {
    const request = database.transaction('state').objectStore('state').get('current');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function commitState(database, next, revision) {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction('state','readwrite');
    const store = transaction.objectStore('state');
    const request = store.get('current');
    let conflict = false;
    request.onsuccess = () => {
      if ((request.result?.revision ?? 0) !== revision) {
        conflict = true;
        transaction.abort();
        return;
      }
      store.put(next, 'current');
    };
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(conflict ? Error('Postęp jest nowszy w innej karcie. Odśwież tę kartę, aby wczytać najnowszy stan.') : transaction.error ?? Error('Przerwany zapis.'));
    transaction.onerror = () => reject(transaction.error);
  });
}

export async function createStore() {
  let state = initialState();
  let database;
  let mode = 'memory';
  try {
    database = await openDatabase();
    const previous = await fetchState(database);
    if (previous) state = previous;
    mode = 'indexeddb';
  } catch {
    database?.close();
    database = undefined;
    try {
      const local = localStorage.getItem(BACKUP_KEY);
      if (local) state = parseBackup(local);
      localStorage.setItem(BACKUP_KEY, JSON.stringify(state));
      mode = 'local';
    } catch { /* The user can download a copy from settings. */ }
  }
  let pending = Promise.resolve();
  return {
    get current() { return state; },
    get mode() { return mode; },
    serialize() { return JSON.stringify({ format: 'akari-progress', date: new Date().toISOString(), progress: state }); },
    change(mutator) {
      const result = pending.then(async () => {
        const next = structuredClone(state);
        mutator(next);
        next.revision = state.revision + 1;
        if (database) await commitState(database, next, state.revision);
        else if (mode === 'local') {
          const previous = JSON.parse(localStorage.getItem(BACKUP_KEY) ?? '{}');
          if ((previous.revision ?? 0) !== state.revision) throw Error('Postęp zmienił się w innej karcie. Odśwież tę kartę.');
          localStorage.setItem(BACKUP_KEY, JSON.stringify(next));
        }
        state = next;
        return state;
      });
      pending = result.catch(() => {});
      return result;
    },
    async restore(copy) {
      return this.change(next => Object.assign(next, copy));
    },
  };
}

export function completion(state, day) {
  return ownRecord(state.days, day)?.status ?? 'open';
}

export function nextDay(state) {
  for (let day = 1; day <= 30; day += 1) if (completion(state, day) === 'open') return day;
  return 30;
}
