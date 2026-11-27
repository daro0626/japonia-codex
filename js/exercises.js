import { allWords, lessons, lessonFor, wordKey } from './course/index.js';
import { tracks, toHiragana, writingWords } from './scripts.js';
import { dueUnits } from './review.js';
import { cashCases, ramenCases, trainCases } from './games.js';

export function normalize(value) {
  return String(value).normalize('NFKC').replace(/[\s、。？！・,.?!「」\u3000]/gu, '');
}

export function assess(text, entry, { unknown = true } = {}) {
  const answer = normalize(text);
  const permitted = [entry.ja, entry.reading, ...entry.aliases].map(normalize);
  if (answer && permitted.some(item => item === answer || toHiragana(item) === toHiragana(answer))) return { outcome: 'correct', message: 'Tak. Ta odpowiedź spełnia cel zadania.' };
  const source = normalize(entry.ja);
  if (source.includes('を') && answer === source.replace('を','は')) return { outcome: 'incorrect', message: 'W tym neutralnym wzorcu を wskazuje rzecz objętą działaniem lub prośbą. は zmieniłoby temat lub dodało kontrast.' };
  if (source.includes('ありません') && answer === source.replace('ありません','あります')) return { outcome: 'incorrect', message: 'あります mówi, że rzecz jest. ありません mówi, że jej nie ma.' };
  return unknown ? { outcome: 'unknown', message: 'Tego wariantu kurs nie potwierdza. Porównaj go ze wzorcem. Możesz zachować swoją odpowiedź do późniejszego sprawdzenia.' }
    : { outcome: 'incorrect', message: 'Znaczenie lub układ nie pasują do zadania. Porównaj elementy z poniższym wzorcem.' };
}

export function shuffle(items, salt = 0) {
  const mixed = items.slice();
  let value = (salt + 9) >>> 0;
  for (let i = mixed.length - 1; i > 0; i -= 1) {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    const j = value % (i + 1);
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

const wordLookup = new Map(allWords.map(word => [wordKey(word), word]));
const characterLookup = Object.fromEntries(Object.entries(tracks).map(([track, value]) => [track, new Map(value.items.map(item => [item.char, item]))]));
const gameCases = {cash:cashCases,ramen:ramenCases,train:trainCases};

export function wordCard(word, variant = 0, skill = 'reading') {
  return { id: `${wordKey(word)}:${skill}:${variant}`, kind: 'word', word: wordKey(word), unit: `${wordKey(word)}:${skill}`, variant: `${skill}-${variant % 3}`, skill, side: variant % 3 };
}

export function wordOptions(word, task, day) {
  const chapter = day?.words ?? allWords.filter(other => other.day === word.day);
  const values = [word, ...shuffle([...chapter, ...allWords], task.side + word.day).filter(other => other.pl !== word.pl && other.ja !== word.ja)];
  return shuffle([...new Map(values.map(other => [task.side === 1 ? other.ja : other.pl, other])).values()].slice(0, 4), task.side + word.day * 11);
}

export function drillCard(day, mode, index) {
  const kind = { listen: 'listen', build: 'build', type: 'type' }[mode];
  const skill = mode === 'listen' ? 'listening' : 'production';
  return { id: `${day.id}-${mode}-${index}`, kind, index, unit: `lesson:${day.id}:${index}:${skill}`, variant: mode };
}

export function currentWord(key) { return wordLookup.get(key); }
export function currentCharacter(track, character) { return characterLookup[track]?.get(character); }

function nextVariant(item) {
  return [0,1,2].find(value => !item.variants.some(variant => variant.endsWith(`-${value}`))) ?? ((item.stage + 1) % 3);
}

function getReviewTask(key, item) {
  const skill = key.slice(key.lastIndexOf(':') + 1);
  if (key.startsWith('word:')) {
    const word = currentWord(key.slice(0,key.lastIndexOf(':')));
    if (word) return wordCard(word, nextVariant(item), skill);
  }
  if (key.startsWith('script:')) {
    const [, track, char] = key.split(':');
    if (tracks[track]) {
      if (skill === 'reading' && currentCharacter(track,char)) return {id:key,kind:'script-review',char,track,unit:key,variant:`read-${nextVariant(item)}`};
      return { id:key, kind:'write', chars:char, track, unit:key, review:true, variant:`memory-${nextVariant(item)}` };
    }
  }
  if (key.startsWith('lesson:')) {
    const [, day, index] = key.split(':');
    if (lessonFor(Number(day))?.drills[index]) {
      const variant = ['0','1','2'].find(id=>!item.variants.some(value=>value.endsWith(`-${id}`))) ?? String(item.stage%3);
      const mode = skill === 'listening' ? 'listen' : variant === '1' ? 'build' : 'type';
      return { ...drillCard(lessonFor(Number(day)),mode,Number(index)), day:Number(day), review:true, variant:`${mode}-${variant}` };
    }
  }
  if (key.startsWith('game:')) {
    const [, game] = key.split(':');
    if (gameCases[game]) return {id:key,kind:'game-review',game,case:(item.stage+item.hits+1)%gameCases[game].length,unit:key,variant:`game-${item.stage}`};
  }
  return null;
}

export function planReview(state, limit = 20, now = Date.now()) {
  const selected = key => !state.settings.focusOnly || key.startsWith(`script:${state.settings.track}:`);
  const tasks = dueUnits(state,now).filter(([key]) => selected(key))
    .map(([key,item]) => getReviewTask(key,item)).filter(Boolean);
  const waiting = Object.entries(state.units).filter(([key,item]) => selected(key) && item.due === null && item.hits < 3 && item.hits>0);
  const queued = waiting.map(([key,item]) => getReviewTask(key,item)).filter(Boolean);
  tasks.push(...queued.slice(0,Math.max(0,limit-tasks.length)));
  return tasks.slice(0,limit);
}

export function reviewChoice(task) {
  if (task.kind==='script-review') {
    const track=tracks[task.track];
    const answer=currentCharacter(task.track,task.char);
    const other=shuffle(track.items,task.char.codePointAt(0)).filter(item=>item.char!==answer.char&&item.pl!==answer.pl);
    return { answer, choices:shuffle([answer,...other.slice(0,3)],task.char.codePointAt(0)+1) };
  }
  const entries=gameCases[task.game].map(item=>item.line);
  const answer=entries[task.case];
  return { answer, choices:shuffle([answer,...shuffle(entries,task.case).filter(item=>item.pl!==answer.pl).slice(0,3)],task.case+87) };
}

export function planLesson(day, state, now = Date.now()) {
  const review = planReview(state, state.settings.pace === 'short' ? 2 : 5, now);
  const words = day.words.filter(word => word.active);
  const capacity = review.length > 3 ? 3 : ({ short: 3, standard: 5, long: 7 })[state.settings.pace];
  const selected = (state.settings.pace === 'long' && words.length ? day.words : words).slice(0,capacity);
  const fresh = selected.map((word,index) => {
    const item = state.units[`${wordKey(word)}:reading`];
    return wordCard(word, item ? nextVariant(item) : index % 3);
  });
  const activeTrack = state.settings.track;
  const scriptChars = [...day.script];
  const fitsTrack = activeTrack === 'hiragana' ? /^[ぁ-ゔ]+$/u.test(day.script) : activeTrack === 'katakana' ? /^[ァ-ヺー]+$/u.test(day.script) : /^[\u3400-\u9fff]+$/u.test(day.script);
  const seq = writingWords[activeTrack];
  const fallback = day.id < 8 ? tracks[activeTrack].items[(day.id - 1) * 3].char : seq[(day.id - 1) % seq.length];
  const drawing = fitsTrack || scriptChars.every(digit => /^\d$/.test(digit)) ? day.script : fallback;
  const end = [
    { kind: 'dialogue', id: 'dialogue' }, { kind: 'mission', id: 'mission' },
    { kind: 'write', id: 'writing', chars: drawing, track: activeTrack, unit: `script:${activeTrack}:${drawing}`, variant: 'trace' },
    { kind: 'speak', id: 'speak', unit: `lesson:${day.id}:speaking`, variant: 'repeat' }, { kind: 'culture', id: 'culture' },
  ];
  const tasks = [ ...review, { kind: 'learn', id: 'rule' }, ...(selected.length ? [{ kind: 'words', id: 'new-words', words: selected.map(wordKey) }] : []), ...fresh,
    drillCard(day,'listen',0), drillCard(day,'build',1), drillCard(day,'type',2), ...end ];
  if (state.settings.pace === 'long' || day.id >= 29) tasks.splice(tasks.length - end.length, 0, drillCard(day,'listen',1), drillCard(day,'build',0));
  return tasks;
}

export function planPlacement() {
  return [lessonFor(2),lessonFor(6),lessonFor(10),lessonFor(16),lessonFor(23),lessonFor(25)].map((day, index) => ({ ...drillCard(day,index % 2 ? 'listen':'build',0), day: day.id, placement: true }));
}

export function sessionLesson(session, task) { return lessonFor(task.day ?? session.day); }

export function allExerciseEntries() {
  return lessons.flatMap(day => [...day.words, ...day.examples, ...day.drills, ...day.dialogue, ...day.mission.options]);
}
