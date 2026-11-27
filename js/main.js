import { createStore, parseBackup, nextDay } from './state.js';
import { currentView } from './session-utils.js';
import { lessonFor, lessons, allWords } from './course/index.js';
import { assess, currentWord, planLesson, planPlacement, planReview, sessionLesson, shuffle, wordCard, reviewChoice } from './exercises.js';
import { recordAttempt } from './review.js';
import { tracks, toHiragana } from './scripts.js';
import { strokes } from './strokes.js';
import { mountWriting } from './writing.js';
import { chooseCandidates, convertRomaji } from './keyboard.js';
import { playJapanese, playRecording, recordAudio, stopAudio } from './audio.js';
import { audioKey } from './audio-data.js';
import { audioVersion, slowKeys } from './audio-assets.js';
import { town, shell, districtPage, dayPage, garden } from './town.js';
import { lessonView } from './lesson-view.js';
import { academy, album, albumResults, createGame, gameItem, gamesPage, gamePage, settings, heading } from './extras.js';
import { esc, icon } from './ui.js';

const root = document.querySelector('#app');
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault(); document.querySelector('#main')?.focus();
});
const signal = document.querySelector('#announcement');
const store = await createStore();
const prefs = () => store.current.settings;
const ui = {
  tiles: [], answer:'', composition:false, romanBuffer:'', heard:false, keyboardMode:'romaji', katakana:false, kanaExtended:false,
  hint:false, feedback:null, drawMode:'trace', drawMessage:'', drawIndex:0, drawAssisted:false, drawReady:false,
  board:null, practice:null, extended:false, numberPractice:false, scriptQuiz:null,
  recorder:null, recordUrl:null, recording:false, capture:0,
  tomo:false, filter:'', album:'all', albumLimit:24, game:null, pendingCopy:null, offlineStatus:'', result:null,
};
let busy = false;
let view = currentView(location.hash);
const session = () => store.current.session;
const currentTask = () => session()?.tasks[session().index];
const isSession = () => view === 'session' && !!session();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

function announce(message) {
  const text = String(message);
  signal.textContent = text;
  let toast = document.querySelector('#toast');
  if (!toast) { toast = document.createElement('div'); toast.id = 'toast'; toast.className = 'toast'; document.body.append(toast); }
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(announce.timer);
  announce.timer = setTimeout(() => { toast.hidden = true; }, 4600);
}

function go(path) {
  if (location.hash === `#${path}`) render();
  else location.hash = path;
}

function clearRecording() {
  ui.capture += 1;
  ui.recorder?.stop();
  ui.recorder = null;
  ui.recording = false;
  if (ui.recordUrl) URL.revokeObjectURL(ui.recordUrl);
  ui.recordUrl = null;
}

function resetExercise() {
  stopAudio(); clearRecording();
  Object.assign(ui,{tiles:[],answer:'',romanBuffer:'',heard:false,hint:false,feedback:null,drawMode:'trace',drawMessage:'',drawIndex:0,drawAssisted:false,drawReady:false});
}

function loadExercise() {
  ui.feedback = session()?.feedback ?? null;
  ui.hint = Boolean(session()?.helped);
  const task = currentTask();
  if (task?.kind === 'write' && task.review) ui.drawMode = 'memory';
}

window.addEventListener('hashchange',() => {
  const to = currentView(location.hash);
  if (to === view) return;
  stopAudio(); clearRecording();
  if (to !== 'writing') { ui.practice = null; ui.scriptQuiz = null; }
  view = to;
  if (to === 'session') loadExercise();
  if (to.startsWith('game-')) {
    const key = to.slice(5);
    ui.game = createGame(key,store.current.games[key] ?? 0);
  }
  render(true);
});

function render(focus = false) {
  const focused = root.contains(document.activeElement) ? document.activeElement : null;
  const state = store.current;
  if (isSession()) {
    root.innerHTML = lessonView(session(),ui,prefs());
  } else {
    let title = 'Miasteczko';
    let html;
    if (view.startsWith('district-')) html = districtPage(Number(view.slice(9)),state);
    else if (view.startsWith('day-')) html = dayPage(Number(view.slice(4)),state);
    else if (view === 'garden') html = garden(state);
    else if (view === 'writing') { title = 'Szkoła pisma'; html = academy(state,ui); }
    else if (view === 'album') { title = 'Album'; html = album(state,ui); }
    else if (view === 'settings') { title = 'Ustawienia'; html = settings(state,store.mode,ui); }
    else if (view === 'games') { title = 'Gry'; html = gamesPage(state); }
    else if (view.startsWith('game-')) { title = 'Gry'; ui.game ??= createGame(view.slice(5),state.games[view.slice(5)] ?? 0); html = gamePage(ui.game); }
    else if (view === 'finished' && ui.result) { title = 'Podsumowanie'; html = finishedPage(ui.result); }
    else html = town(state, ui.tomo);
    root.innerHTML = shell(view,state,title,html);
  }
  mountBoard();
  updateCandidates();
  if (focus) {
    document.querySelector('#main')?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  } else if (focused?.id) {
    document.getElementById(focused.id)?.focus({preventScroll:true});
  } else if (focused?.dataset.do) {
    const match = [...root.querySelectorAll('[data-do]')].find(element=>!element.disabled && Object.entries(focused.dataset).every(([key,value])=>element.dataset[key]===value));
    match?.focus({preventScroll:true});
  }
}

function finishedPage(result) {
  const title = result.mode === 'placement' ? 'Twój punkt wyjścia' : result.mode === 'review' ? 'Powtórki zakończone' : result.day === 30 ? 'Miesiąc w Akari-chō' : 'Spacer ukończony';
  const summary = result.mode === 'placement' ? `${result.correct} z ${result.total} odpowiedzi. Wybierz start od początku albo samodzielnie pomiń znane dni.` : `${result.correct} samodzielnych trafień. ${result.day===30?'Możesz teraz obejrzeć ogród i wrócić do dowolnej lekcji.':'Zawsze możesz wrócić do ćwiczeń i albumu.'}`;
  return `${heading(title,summary,'lantern','amber')}<section class="panel completion-panel"><span class="completion-light" aria-hidden="true">${icon('lantern',70)}</span><h2>${result.mode==='lesson'?esc(lessonFor(result.day).title):'Co dalej?'}</h2><div class="actions"><a class="button primary" href="#town">Wróć do miasteczka</a>${result.mode==='placement'&&result.correct>=4?'<button class="button secondary" data-do="skip-foundations">Pomiń dni 1–4</button>':'<a class="button secondary" href="#garden">Zobacz ogród</a>'}</div></section>`;
}

function mountBoard() {
  const board = document.querySelector('[data-writing-board]');
  ui.board = null;
  if (!board || ui.feedback) return;
  ui.board = mountWriting(board, board.dataset.char, { mode:ui.drawMode, reduced:matchMedia('(prefers-reduced-motion: reduce)').matches, onComplete:value => {
    ui.drawAssisted ||= value.assisted;
    ui.drawReady = value.done;
    ui.drawMessage = value.message;
    const status = document.querySelector('#writing-message');
    if (status) status.textContent = value.message;
    const next = document.querySelector('[data-writing-complete]');
    if (next) { next.hidden = !value.done; if (value.done) next.textContent = ui.drawIndex < [...drawTarget()].length - 1 ? 'Następny znak' : 'Zakończ zapis'; }
  } });
}

function drawTarget() { return isSession() ? currentTask().chars : ui.practice; }

async function start(day, mode = 'lesson') {
  if (mode === 'lesson' && prefs().focusOnly) { go('writing'); announce('Aktywny jest tryb skupienia na piśmie. W Szkole pisma możesz go połączyć z kursem.'); return; }
  if (session()) {
    if (mode === session().mode && day === session().day) { go('session'); return; }
    if (!window.confirm('Trwa inna sesja. Zachować odpowiedzi i otworzyć nową sesję?')) return;
  }
  let tasks;
  if (mode==='placement') tasks = planPlacement();
  else if (mode==='review') {
    tasks = planReview(store.current,16);
    if (!tasks.length && !prefs().focusOnly) tasks = lessonFor(day).words.filter(word=>word.active).slice(0,4).map((word,index)=>wordCard(word,index));
    if (!tasks.length) { announce('Nie ma obecnie zaplanowanych powtórek dla tej ścieżki.'); return; }
  } else tasks = planLesson(lessonFor(day),store.current);
  await store.change(state => { state.session = {mode,day,tasks,index:0,correct:0,total:0,feedback:null,helped:false}; });
  resetExercise(); loadExercise(); go('session');
}

async function advance() {
  const previous = session();
  const task = currentTask();
  const done = previous.index === previous.tasks.length - 1;
  const now = Date.now();
  await store.change(state => {
    if (task.kind === 'words') for (const word of task.words) state.seen[word] ??= now;
    if (done) {
      if (previous.mode==='lesson') state.days[previous.day] = {status:'done',at:now};
      state.session = null;
    } else Object.assign(state.session,{index:state.session.index+1,feedback:null,helped:false});
  });
  resetExercise();
  if (done) { ui.result = previous; go('finished'); }
  else { loadExercise(); render(true); }
}

async function submit(outcome, message, entry, answer = '') {
  const task = currentTask();
  if (!task || session().feedback) return;
  const verdict = { outcome, message, entry, answer };
  await store.change(state => {
    const active = state.session;
    const listening = ['listen','game-review'].includes(task.kind) || task.skill === 'listening';
    const helped = active.helped || (task.kind === 'write' && ui.drawAssisted) || (listening && !ui.heard);
    const practice = active.mode === 'placement' || Boolean(task.repair);
    recordAttempt(state,task,outcome,{helped,practice});
    if (task.word) state.seen[task.word] ??= Date.now();
    if (outcome === 'correct' && !helped) active.correct += 1;
    if (outcome !== 'self') active.total += 1;
    active.feedback = verdict;
    if (outcome==='incorrect' && !task.repair && active.mode==='lesson' && active.tasks.length < 38 && ['word','listen','build','type'].includes(task.kind)) {
      const retry = { ...task, id:`${task.id}-repair`, repair:true };
      if (retry.kind==='word') retry.side = (retry.side+1)%3;
      if (retry.kind==='type') retry.kind = 'build';
      // Space repair away from the original item and keep the cultural close.
      const index = Math.min(active.index+4,active.tasks.length-1);
      active.tasks.splice(index,0,retry);
    }
  });
  ui.feedback = verdict;
  render();
  document.querySelector('.feedback')?.scrollIntoView({block:'nearest'});
  document.querySelector('[data-do="continue"]')?.focus({preventScroll:true});
}

async function typeCheck() {
  if (ui.composition) return;
  const day = sessionLesson(session(),currentTask());
  const entry = day.drills[currentTask().index];
  const answer = readAnswer(true).trim();
  if (!answer) { announce('Najpierw wpisz odpowiedź.'); return; }
  const result = assess(answer,entry);
  await submit(result.outcome,result.message,entry,answer);
}

const answerInput = () => document.querySelector('#japanese-answer');
function readAnswer(final = false) {
  const value = answerInput()?.value ?? ui.answer;
  return ui.keyboardMode === 'romaji' ? convertRomaji(value,{ katakana:false, final }) : value;
}

function updateCandidates() {
  const element = document.querySelector('[data-candidates]');
  const task = currentTask();
  const input = answerInput();
  if (!element || !task || !input || ui.composition) return;
  const day = sessionLesson(session(),task);
  const entry = day.drills[task.index];
  const local = [...new Map([entry,...day.words,...allWords].map(item=>[item.ja,item])).values()];
  const before = input.value.slice(0,input.selectionStart ?? input.value.length);
  const converted = ui.keyboardMode === 'romaji' ? convertRomaji(before,{final:true}) : before;
  const values = chooseCandidates(converted,local).filter(item => item.ja !== before);
  element.innerHTML = values.length ? values.map(item=>`<button class="candidate" type="button" data-do="candidate" data-value="${esc(item.ja)}" data-reading="${esc(item.reading)}" lang="ja">${esc(item.ja)}</button>`).join('') : '<small>Kandydaci pojawią się po wpisaniu odczytu.</small>';
}

function typeKey(key, isDelete = false) {
  const input = answerInput();
  if (!input) return;
  let from = input.selectionStart ?? input.value.length;
  const to = input.selectionEnd ?? from;
  if (isDelete && from===to) from=Math.max(0,from-1);
  const prefix = input.value.slice(0,from);
  let next = prefix+key;
  if (ui.keyboardMode === 'romaji') {
    const suffix = next.match(/[A-Za-z'-]+$/u)?.[0] ?? '';
    if (suffix) next = next.slice(0,-suffix.length)+convertRomaji(suffix,{katakana:ui.katakana});
  }
  input.value = next + input.value.slice(to);
  input.setSelectionRange(next.length,next.length);
  ui.answer = input.value;
  updateCandidates();
}

function chooseCandidate(value, reading) {
  const input=answerInput();
  if (!input) return;
  const at=input.selectionStart ?? input.value.length;
  const prefix=ui.keyboardMode==='romaji'?convertRomaji(input.value.slice(0,at),{final:true}):input.value.slice(0,at);
  if (!toHiragana(prefix).endsWith(toHiragana(reading))) return;
  const before=prefix.slice(0,-reading.length)+value;
  input.value=before+input.value.slice(at);
  input.setSelectionRange(before.length,before.length);
  ui.answer=input.value; updateCandidates();
}

async function drawingDone(self = false) {
  const chars = [...drawTarget()];
  if (!self && !ui.drawReady) return;
  ui.drawAssisted ||= self;
  if (ui.drawIndex < chars.length-1) { ui.drawIndex += 1; ui.drawReady=false; ui.drawMessage=''; render(); return; }
  const result = self ? 'self' : 'correct';
  if (isSession()) {
    await submit(result,self?'Porównanie zapisano jako własną próbę.':'Próba pisania zapisana.',null);
  } else {
    const track = prefs().track;
    const unit = `script:${track}:${chars.join('')}`;
    await store.change(state => {
      const index = [0,1,2].find(i=>!state.units[unit]?.variants.includes(`memory-${i}`)) ?? 0;
      recordAttempt(state,{id:unit,unit,variant:`memory-${index}`},result,{helped:ui.drawAssisted});
    });
    ui.practice = null;
    announce(self?'Własna próba zapisana.':'Zapisano ćwiczenie pisma.');
    render(true);
  }
}

async function toggleRecorder() {
  if (ui.recording) { ui.recorder?.stop(); return; }
  const token = ++ui.capture;
  ui.recorder = await recordAudio({audioOverride:prefs().audioOverride,onError:message=>{ui.recording=false;render();announce(message);},onStop:blob=>{
    if (token !== ui.capture) return;
    if (ui.recordUrl) URL.revokeObjectURL(ui.recordUrl);
    ui.recordUrl=blob.size?URL.createObjectURL(blob):null;
    ui.recording=false; ui.recorder=null; render();
  }});
  if (token!==ui.capture) { ui.recorder.stop(); ui.recorder=null; return; }
  ui.recording=true; render();
}

async function checkGame() {
  const game = ui.game;
  if (game.solved) return;
  const item = gameItem(game);
  const sum=game.wallet.reduce((n,coin)=>n+coin,0);
  const tray=game.tray ?? item.given;
  if (game.key==='train' && game.choice===null) { announce('Wybierz połączenie na tablicy.'); return; }
  const correct = game.key==='cash' ? sum===item.amount : game.key==='ramen' ? Object.keys(item.target).every(key=>tray[key]===item.target[key]) : item.options[game.choice]?.correct;
  const outcome=correct?'correct':'incorrect';
  await store.change(state=>{
    if (correct) state.games[game.key]=(state.games[game.key]??0)+1;
    recordAttempt(state,{unit:`game:${game.key}:listening`,id:`round-${game.index}`,variant:`game-${game.index}`},outcome,{practice:!game.started,helped:game.assisted});
  });
  if (!correct) game.assisted=true;
  game.solved=Boolean(correct);
  game.feedback=correct ? (game.key==='cash'?'Kwota się zgadza. Kasjer przyjmuje płatność.':game.key==='ramen'?'Zamówienie się zgadza. Możesz je potwierdzić na głos.':'Dobry wybór. Wsiadasz do właściwego pociągu.') :
    game.key==='cash' ? `Na tacce jest ${sum} jenów. Odsłuchaj cenę i dobierz kwotę.` : game.key==='ramen' ? 'Co najmniej jedna ilość się różni. Posłuchaj kolejności i liczników.' : 'Sprawdź razem kierunek, godzinę i numer toru.';
  render();
}

function saveFile(name,text) {
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const anchor=document.createElement('a');anchor.href=url;anchor.download=name;
  document.body.append(anchor);anchor.click();anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
}

async function offlineWeek() {
  if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) { announce('Po pierwszym wczytaniu odśwież stronę, aby włączyć tryb offline.'); return; }
  const day=nextDay(store.current);
  const first=Math.min(22,1+Math.floor((day-1)/7)*7);
  const days=lessons.slice(first-1,first+6+(first===22?2:0));
  const keys=[...new Set(days.flatMap(lesson=>[...lesson.words,...lesson.examples,...lesson.drills,...lesson.dialogue,...lesson.mission.options].map(line=>audioKey(line.ja,line.role))))];
  const files=keys.flatMap(key=>[
    `./assets/audio/${key}-n.m4a?v=${audioVersion}`,
    ...(slowKeys.has(key)?[`./assets/audio/${key}-s.m4a?v=${audioVersion}`]:[]),
  ]);
  const cache=await caches.open('akari-codex-media-v1');
  ui.offlineStatus='Pobieranie nagrań…';render();
  let available=0;
  for (let i=0;i<files.length;i+=8) {
    const results=await Promise.allSettled(files.slice(i,i+8).map(async file=>{ if (!await cache.match(file)) await cache.add(file); }));
    available+=results.filter(x=>x.status==='fulfilled').length;
    ui.offlineStatus=`Zapisano ${available} z ${files.length} nagrań.`;
    const label=document.querySelector('[data-offline-status]');if(label)label.textContent=ui.offlineStatus;
  }
  announce(available===files.length?'Nagrania tygodnia są dostępne offline.':'Część nagrań wymaga ponownego pobrania.');
}

const commands = {
  tomo:()=>{ui.tomo=!ui.tomo;render(); document.querySelector('.hero-tomo')?.focus();},
  start: element=>start(Number(element.dataset.day)), resume:()=>go('session'),
  placement:()=>start(1,'placement'), review:()=>start(nextDay(store.current),'review'), leave:()=>go('town'),
  'skip-day':async element=>{ const day=Number(element.dataset.day); await store.change(state=>{state.days[day]={status:'skipped',at:Date.now()};}); announce('Dzień pominięty. Nadal możesz go otworzyć z mapy.'); go('town'); },
  'skip-foundations':async()=>{ await store.change(state=>{for(let day=1;day<=4;day+=1) state.days[day]??={status:'skipped',at:Date.now()};}); go('town'); },
  continue:advance,'skip-step':advance,
  hint:async()=>{ if (ui.hint) return; await store.change(state=>{state.session.helped=true;}); ui.hint=true; render(); },
  choice:element=>{
    const task=currentTask(), day=sessionLesson(session(),task), isTrue=element.dataset.answer==='true';
    const outcome=isTrue?'correct':'incorrect';
    if (task.kind==='script-review') {
      const {answer}=reviewChoice(task);
      return submit(outcome,`${answer.char} · ${answer.pl}${answer.example ? ` · ${answer.example} (${answer.exampleReading})` : ''}`,null);
    }
    if (task.kind==='game-review') return submit(outcome,isTrue?'Rozpoznajesz szczegóły komunikatu.':'Porównaj wybraną odpowiedź z zapisem komunikatu.',reviewChoice(task).answer);
    const line=task.kind==='word'?currentWord(task.word):day.drills[task.index];
    return submit(outcome,isTrue?'Rozpoznajesz właściwe znaczenie.':`Posłuchaj lub przeczytaj wzorzec. ${task.kind==='word'?'Zwróć uwagę, jaki sens ma wyraz.':day.contrast}`,line);
  },
  'mission-answer':element=>{const day=sessionLesson(session(),currentTask()),picked=day.mission.options[Number(element.dataset.option)]; return submit(picked.correct?'correct':'incorrect',picked.note,day.mission.options[0]);},
  tile:element=>{ui.tiles.push(Number(element.dataset.index));render();},
  'remove-tile':element=>{ui.tiles=ui.tiles.filter(index=>index!==Number(element.dataset.index));render();},
  'check-build':()=>{const task=currentTask(),day=sessionLesson(session(),task),entry=day.drills[task.index];if(!ui.tiles.length) return announce('Najpierw ułóż zdanie.'); const result=assess(ui.tiles.map(index=>entry.tokens[index]).join(''),entry,{unknown:false});return submit(result.outcome,result.outcome==='incorrect'?`${result.message} ${day.contrast}`:result.message,entry);},
  'check-type':typeCheck,
  'note-answer':async()=>{if(!ui.feedback || ui.feedback.noted) return; const feedback={...ui.feedback,noted:true}; await store.change(state=>{state.notes.push({answer:feedback.answer.slice(0,300),prompt:feedback.entry.pl,at:Date.now()});state.session.feedback=feedback;});ui.feedback=feedback;render();},
  key:element=>typeKey(element.dataset.key),'key-delete':()=>typeKey('',true),
  'key-mode':element=>{ ui.answer=readAnswer(ui.keyboardMode==='romaji');ui.keyboardMode=element.dataset.mode;render(); },
  'key-script':()=>{ui.katakana=!ui.katakana;render();},'key-extended':()=>{ui.kanaExtended=!ui.kanaExtended;render();},candidate:element=>chooseCandidate(element.dataset.value,element.dataset.reading),
  'draw-mode':element=>{ ui.drawAssisted ||= ui.drawReady || ui.drawIndex>0 || (ui.drawMode !== 'memory' && ui.drawIndex>0);ui.drawMode=element.dataset.mode;ui.drawReady=false;ui.drawMessage='';render(); },
  'draw-undo':()=>ui.board?.undo(), 'draw-reset':()=>{ui.drawReady=false;ui.board?.reset();},'draw-reveal':()=>ui.board?.reveal(),
  'draw-self':()=>{if(!ui.drawAssisted){ui.board?.reveal();ui.drawAssisted=true;announce('Porównaj swój ślad z pokazanym wzorcem i potwierdź próbę.');return;}return drawingDone(true);},
  'finish-write':()=>drawingDone(), spoken:()=>submit('self','Zapisano samodzielną praktykę mówienia.',null),
  record:toggleRecorder, 'play-recording':()=>playRecording(ui.recordUrl,prefs().audioOverride), 'erase-recording':()=>{stopAudio();clearRecording();render();},
  'choose-track':async element=>{await store.change(state=>{state.settings.track=element.dataset.track;});ui.practice=null;ui.scriptQuiz=null;ui.extended=false;render();},
  'focus-track':async()=>{await store.change(state=>{state.settings.focusOnly=!state.settings.focusOnly;});render();},
  'show-basic':()=>{ui.extended=false;render();},'show-extended':()=>{ui.extended=true;render();},
  'writing-words':()=>{ui.numberPractice=false;render();},'writing-numbers':()=>{ui.numberPractice=true;render();},
  practice:element=>{ const target=element.dataset.target;if(![...target].every(char=>strokes[char]))return; resetExercise();ui.practice=target;render(true); },
  'exit-practice':()=>{ui.practice=null;resetExercise();render(true);},
  'start-script-quiz':()=>{const list=tracks[prefs().track].items.filter(item=>item.base!==ui.extended||prefs().track==='kanji');ui.scriptQuiz={questions:shuffle(list,store.current.revision+71).slice(0,8),index:0,score:0,feedback:null};render(true);},
  'script-answer':async element=>{const quiz=ui.scriptQuiz;if(!quiz||quiz.feedback)return;const correct=element.dataset.answer==='true', item=quiz.questions[quiz.index];const unit=`script:${prefs().track}:${item.char}:reading`;await store.change(state=>recordAttempt(state,{id:unit,unit,variant:`read-${state.revision % 3}`},correct?'correct':'incorrect'));quiz.score+=Number(correct);quiz.feedback=correct?'correct':'incorrect';render();},
  'next-script-question':()=>{ui.scriptQuiz.index+=1;ui.scriptQuiz.feedback=null;render(true);},
  'exit-quiz':()=>{ui.scriptQuiz=null;render(true);},
  'album-filter':element=>{ui.album=element.dataset.filter;ui.albumLimit=24;render();},'album-more':()=>{ui.albumLimit+=24;render();},
  'save-word':async element=>{const key=element.dataset.word; await store.change(state=>{if(state.saved.includes(key))state.saved=state.saved.filter(item=>item!==key);else state.saved.push(key);});render();},
  'game-hint':()=>{ui.game.help=!ui.game.help;ui.game.assisted ||= ui.game.help;render();},
  'add-coin':element=>{if(ui.game.wallet.length<35)ui.game.wallet.push(Number(element.dataset.coin));render();},
  'remove-coin':element=>{ui.game.wallet.splice(Number(element.dataset.index),1);render();},
  'reset-wallet':()=>{ui.game.wallet=[];ui.game.feedback=null;render();},
  'change-tray':element=>{const game=ui.game;game.tray??={...gameItem(game).given};const key=element.dataset.product;game.tray[key]=Math.min(4,Math.max(0,game.tray[key]+Number(element.dataset.increment)));render();},
  route:element=>{ui.game.choice=Number(element.dataset.option);render();},'check-game':checkGame,
  'next-game':()=>{ui.game=createGame(ui.game.key,ui.game.index+1);render(true);},
  'export-backup':()=>saveFile('akari-cho-postep.json',store.serialize()),'export-notes':()=>saveFile('akari-cho-uwagi.json',JSON.stringify(store.current.notes,null,2)),
  'import-choose':()=>document.querySelector('[data-import-input]').click(),'cancel-import':()=>{ui.pendingCopy=null;render();},
  'restore-backup':async()=>{if(!ui.pendingCopy)return;await store.restore(ui.pendingCopy);ui.pendingCopy=null;render();announce('Kopia przywrócona.');},
  'prepare-offline':offlineWeek,
};

function report(error) { announce(error?.message ?? 'Nie udało się wykonać działania.'); }
root.addEventListener('click',async event=>{
  const audio=event.target.closest('[data-audio]');
  if (audio) {
    if (ui.recording) { announce('Zakończ nagranie przed odtwarzaniem.'); return; }
    try { await playJapanese(audio.dataset.audio,audio.dataset.role,audio.dataset.slow==='1',prefs().audioOverride);
      if (view.startsWith('game-') && ui.game && gameItem(ui.game).line.ja===audio.dataset.audio) ui.game.started=true;
      if (isSession()) ui.heard = true;
    } catch (error) { report(error); } return;
  }
  const element=event.target.closest('[data-do]');
  if (!element || element.disabled || busy) return;
  const callback=commands[element.dataset.do];if(!callback)return;
  busy=true;
  try { await callback(element); } catch(error) {report(error);} finally {busy=false;}
});
root.addEventListener('submit',async event=>{
  if(event.target.id!=='answer-form')return;
  event.preventDefault();if(busy)return;busy=true;
  try { await typeCheck(); } catch(error){report(error);} finally{busy=false;}
});
root.addEventListener('input',event=>{
  const node=event.target;
  if(node.matches('[data-album-search]')) {ui.filter=node.value;ui.albumLimit=24;document.querySelector('[data-album-results]').innerHTML=albumResults(store.current,ui);}
  if(node.id==='japanese-answer') {ui.answer=node.value;if(!ui.composition)updateCandidates();}
});
root.addEventListener('compositionstart',event=>{if(event.target.id==='japanese-answer')ui.composition=true;});
root.addEventListener('compositionend',event=>{if(event.target.id==='japanese-answer'){ui.composition=false;ui.answer=event.target.value;updateCandidates();}});
root.addEventListener('change',async event=>{
  const node=event.target;
  if(node.dataset.setting) {
    try {await store.change(state=>{state.settings[node.dataset.setting]=node.type==='checkbox'?node.checked:node.value;});}
    catch(error){report(error);render();}
  }
  if(node.matches('[data-import-input]') && node.files[0]) {
    try {if(node.files[0].size>4_000_000)throw Error('Plik jest za duży.');ui.pendingCopy=parseBackup(await node.files[0].text());render();}
    catch(error){report(error);node.value='';}
  }
});
window.addEventListener('pagehide',()=>{stopAudio();clearRecording();});
loadExercise();render();
