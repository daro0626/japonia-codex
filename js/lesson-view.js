import { wordOptions, currentWord, shuffle, sessionLesson, reviewChoice } from './exercises.js';
import { allWords, districtFor } from './course/index.js';
import { audioButtons, esc, icon, ja, pair } from './ui.js';
import { kanaRows, toHiragana, tracks } from './scripts.js';

const kindLabel = {
  learn:['book','Gramatyka'], words:['book','Słownictwo'], word:['book','Przypomnij'], listen:['sound','Słuchanie'], build:['pen','Ułóż zdanie'], type:['keyboard','Odpowiedz po japońsku'],
  dialogue:['sound','Rozmowa'], mission:['pin','Scenka'], write:['pen','Pismo'], speak:['mic','Na głos'], culture:['flower','Kultura'], 'script-review':['pen','Czytanie'], 'game-review':['game','Powtórka sytuacyjna'],
};

const action = (label, name='continue', css='primary', attrs='') => `<button class="button ${css}" type="button" data-do="${name}" ${attrs}>${label}</button>`;

export function lessonView(session,ui,settings) {
  const task = session.tasks[session.index];
  const day = sessionLesson(session,task);
  const district = districtFor(day.id);
  const [glyph,breadcrumb] = kindLabel[task.kind] ?? ['lantern','Powtórka'];
  const content = exercise(task,day,session,ui,settings);
  const title = session.mode === 'placement' ? 'Sprawdzenie poziomu' : session.mode === 'review' ? 'Lampiony pamięci' : `Dzień ${session.day} · ${district.name}`;
  let controls = '';
  if (ui.feedback) controls = action(session.index === session.tasks.length-1 ? 'Zakończ' : 'Dalej');
  else if (['learn','words','dialogue','culture'].includes(task.kind)) controls = action(session.index === session.tasks.length-1 ? 'Zakończ spacer' : 'Dalej');
  else if (task.kind === 'speak') controls = `${action('Powtórzyłam na głos','spoken')}${action('Dalej','skip-step','secondary')}`;
  else if (task.kind === 'write') controls = `${action('Dalej','finish-write','primary','data-writing-complete hidden')}${action('Przejdź bez oceny','skip-step','secondary')}`;
  else if (task.kind === 'type') controls = `${action('Sprawdź odpowiedź','check-type','primary','form="answer-form"')}${action('Podpowiedź','hint','secondary')}`;
  else if (task.kind === 'build') controls = `${action('Sprawdź zdanie','check-build')}${action('Podpowiedź','hint','secondary')}`;
  else controls = action('Podpowiedź','hint','secondary');
  return `<div class="session-page"><header class="session-top"><button class="icon-button" data-do="leave" aria-label="Zamknij i zachowaj postęp">${icon('close')}</button><div class="session-progress"><div><span>${esc(title)}</span><b>${session.index+1} z ${session.tasks.length}</b></div><progress max="${session.tasks.length}" value="${session.index+1}" aria-label="Postęp sesji"></progress></div><span class="badge amber">${icon('lantern',20)}</span></header>
    <main id="main" class="session-body" data-step-kind="${esc(task.kind)}" tabindex="-1"><div class="session-card"><div class="kicker">${icon(glyph,18)} ${breadcrumb}</div>${content}${ui.hint && !ui.feedback ? hintFor(task,day) : ''}${ui.feedback ? feedbackBox(ui.feedback) : ''}</div>
    <div class="session-actions" aria-label="Sterowanie ćwiczeniem">${controls}</div></main></div>`;
}

function exercise(task,day,session,ui,settings) {
  const word = task.kind === 'word' ? currentWord(task.word) : null;
  const entry = day.drills[task.index ?? 0];
  const disabled = ui.feedback ? ' disabled' : '';
  if (task.kind === 'learn') return `<h1>${esc(day.rule)}</h1><p class="session-lead">${esc(day.grammar)}</p><div class="example-stack">${day.examples.map(line => pair(line,{readings:settings.showReadings})).join('')}</div><div class="rule-note"><b>A gdy użyjesz innej formy?</b><p>${esc(day.contrast)}</p></div>`;
  if (task.kind === 'words') return `<h1>Słowa na ten spacer</h1><p class="session-lead">Posłuchaj i powtórz. Każde słowo znajdziesz również w albumie.</p><div class="example-stack">${task.words.map(currentWord).map(line => pair(line,{readings:true})).join('')}</div>`;
  if (task.kind === 'word') {
    const listen = task.skill === 'listening';
    const reverse = !listen && task.side === 1;
    const options = wordOptions(word,task,day);
    return `<h1>${listen ? 'Co słyszysz?' : reverse ? 'Wybierz japoński wyraz' : 'Co to znaczy?'}</h1><div class="quiz-prompt">${listen ? audioButtons(word) : reverse ? `<b>${esc(word.pl)}</b>` : ja(word.ja)}</div><div class="choice-grid">${options.map(other => action(reverse ? ja(other.ja) : esc(other.pl),'choice','choice',`data-answer="${other.ja===word.ja}"${disabled}`)).join('')}</div>`;
  }
  if (task.kind === 'listen') {
    const distractors = [...day.drills,...day.examples,...day.dialogue].filter(item=>item.pl!==entry.pl && item.ja!==entry.ja);
    const options = shuffle([entry,...[...new Map(distractors.map(item=>[item.pl,item])).values()].slice(0,3)],day.id+task.index+session.index);
    return `<h1>Co usłyszałaś?</h1><div class="audio-center">${audioButtons(entry)}</div><div class="choice-grid">${options.map(other=>action(esc(other.pl),'choice','choice',`data-answer="${other===entry}"${disabled}`)).join('')}</div>`;
  }
  if (task.kind === 'script-review' || task.kind === 'game-review') {
    const {answer,choices}=reviewChoice(task);
    const listening=task.kind==='game-review';
    return `<h1>${listening?'Co usłyszałaś?':'Rozpoznaj znak'}</h1><div class="quiz-prompt">${listening?audioButtons(answer):ja(answer.char)}</div><div class="choice-grid">${choices.map(choice=>action(esc(choice.pl),'choice','choice',`data-answer="${choice===answer}"${disabled}`)).join('')}</div>`;
  }
  if (task.kind === 'build') {
    const numbered = entry.tokens.map((token,index)=>({token,index}));
    let bank = shuffle(numbered, day.id + task.index + session.index);
    if (bank.length>1 && bank.every((item,i)=>item.index===i)) bank = [...bank.slice(1),bank[0]];
    const picked = ui.tiles.map(index=>numbered[index]).filter(Boolean);
    return `<h1>Ułóż zdanie</h1><p class="session-lead">${esc(entry.pl)}</p><div class="token-answer" aria-label="Twoje zdanie">${picked.length ? picked.map(item=>action(ja(item.token),'remove-tile','token',`data-index="${item.index}"${disabled}`)).join('') : '<span>Wybierz elementy z dołu.</span>'}</div><div class="token-bank" aria-label="Elementy zdania">${bank.map(item=>action(ja(item.token),'tile','token',`data-index="${item.index}" ${disabled || (ui.tiles.includes(item.index) ? 'disabled' : '')}`)).join('')}</div>`;
  }
  if (task.kind === 'type') return `<h1>Zapisz po japońsku</h1><p class="session-lead">${esc(entry.pl)}</p><form id="answer-form" class="answer-form"><label for="japanese-answer">Twoja odpowiedź</label><input id="japanese-answer" data-keyboard="answer" autocomplete="off" autocapitalize="off" spellcheck="false" lang="ja" inputmode="${ui.keyboardMode==='native'?'text':'none'}" value="${esc(ui.answer)}" ${disabled}></form>${!ui.feedback ? keyboard(ui) : ''}`;
  if (task.kind === 'dialogue') return `<h1>Posłuchaj rozmowy</h1><p class="session-lead">${esc(day.goal)}</p><div class="dialogue-list">${day.dialogue.map((line,i)=>`<article class="dialogue-line role-${line.role}"><span class="speaker-avatar" aria-hidden="true">${icon(line.role==='F'?'flower':'lantern',19)}</span><div class="speech"><span class="speaker-name">${line.role==='F'?'Yui':day.id<8?'Yamada':day.id<15?'Sprzedawca':day.id<22?'Satō':'Rozmówca'}</span>${ja(line.ja)}${line.reading!==line.ja && settings.showReadings?`<small lang="ja" class="reading">${esc(line.reading)}</small>`:''}${audioButtons(line,true)}<details ${settings.showReadings?'open':''}><summary>Po polsku</summary><p>${esc(line.pl)}</p></details></div></article>`).join('')}</div>`;
  if (task.kind === 'mission') return `<h1>Co powiesz?</h1><p class="session-lead">${esc(day.mission.prompt)}</p><div class="choice-grid">${shuffle(day.mission.options,day.id+13).map(line=>action(ja(line.ja),'mission-answer','choice',`data-option="${day.mission.options.indexOf(line)}"${disabled}`)).join('')}</div>`;
  if (task.kind === 'write' && ui.feedback) return `<h1>Zapis pisma</h1><div class="quiz-prompt">${ja(task.chars)}</div>`;
  if (task.kind === 'write') return `<h1>Zapisz znaki</h1>${writingPanel(task.chars,ui.drawMode,ui.drawIndex,ui.drawMessage,true,task.track)}`;
  if (task.kind === 'speak') {
    const line = [...day.examples,...day.dialogue,...day.drills].find(item=>item.ja===day.jp) ?? day.drills[0];
    return `<h1>Powiedz to na głos</h1><p class="session-lead">Posłuchaj, powtórz z pamięci, a jeśli chcesz, nagraj i porównaj.</p><div class="example-stack">${pair(line,{readings:true})}</div><div class="record-controls">${action(icon(ui.recording?'pause':'mic',18)+(ui.recording?' Zakończ nagranie':' Nagraj swoją próbę'),'record','secondary')}${ui.recordUrl?action(icon('play',17)+' Odsłuchaj siebie','play-recording','secondary'):''}${ui.recordUrl?action('Usuń nagranie','erase-recording','subtle'):''}</div><p class="quiet">${ui.recording?'Mikrofon nagrywa.':ui.recordUrl?'Porównaj długość i rytm ze wzorcem. Nagranie pozostaje w tej sesji.':'Nagranie jest dobrowolne i pozostaje na urządzeniu.'}</p>`;
  }
  return `<h1>Ciekawostka na drogę</h1><div class="culture-note"><span class="badge rose">${icon('flower',26)}</span><p>${esc(day.culture.text)}</p></div><p><a href="${esc(day.culture.source)}" target="_blank" rel="noreferrer">Źródło i dalsza lektura</a></p>`;
}

function writingCue(chars,track) {
  if (/^\d+$/u.test(chars)) return {text:[...chars].map(char=>['zero','jeden','dwa','trzy','cztery','pięć','sześć','siedem','osiem','dziewięć'][char]).join(' · ')};
  const item=tracks[track]?.items.find(entry=>entry.char===chars);
  if (item) return {text:item.pl, line:track==='kanji' || 'っッ'.includes(chars)?null:{ja:chars}};
  const word=allWords.find(entry=>entry.ja===chars||entry.reading===toHiragana(chars));
  return word ? {text:word.pl,line:word} : {text:'Odtwórz wybrane wcześniej słowo.'};
}

export function writingPanel(chars,mode,index,message,session=false,track='hiragana') {
  const list = [...chars];
  const cue=writingCue(chars,track);
  return `<div class="writing-panel"><div class="writing-header"><div class="writing-target">${mode==='memory'?`<b>${esc(cue.text)}</b>${cue.line?audioButtons(cue.line,true):''}`:list.map((char,i)=>`<span class="${i === index ? 'current' : i < index ? 'written' : ''}" lang="ja">${esc(char)}</span>`).join('')}</div><span class="quiet">${Math.min(index+1,list.length)} / ${list.length}</span></div><div class="write-modes">${[['trace','Ślad'],['dots','Punkty'],['memory','Z pamięci']].map(([value,label])=>action(label,'draw-mode',mode===value?'primary':'secondary',`data-mode="${value}" aria-pressed="${mode===value}"`)).join('')}</div><div class="writing-board" data-writing-board data-char="${esc(list[Math.min(index,list.length-1)])}"></div><div class="writing-tools">${action(icon('play',16)+' Animuj kreski','draw-reveal','secondary')}${action('Cofnij','draw-undo','secondary')}${action('Od nowa','draw-reset','subtle')}</div><p class="writing-message" id="writing-message" role="status">${esc(message || (mode === 'memory' ? 'Narysuj znak po kolei, bez śladu w polu.' : 'Rysuj palcem lub myszą w kolejności kresek.'))}</p><button class="text-link" type="button" data-do="draw-self">Porównaj i zapisz próbę samodzielnie</button>${!session?'<button class="button primary" data-do="finish-write" data-writing-complete hidden>Zakończ zapis</button>':''}</div>`;
}

function keyboard(ui) {
  const switches = [['romaji','Romaji'],['kana','Kana'],['native','Systemowa']];
  const mode = ui.keyboardMode;
  const keys = mode === 'kana' ? kanaRows(ui.katakana ? 'katakana' : 'hiragana',ui.kanaExtended).flat().map(({char})=>char) : [...'qwertyuiopasdfghjklzxcvbnm'];
  const makeKey = value => action(esc(value),'key','key',`data-key="${esc(value)}"`);
  return `<div class="keyboard"><div class="keyboard-tabs" role="group" aria-label="Tryb klawiatury">${switches.map(([value,label])=>action(label,'key-mode',value===mode?'primary':'secondary',`data-mode="${value}" aria-pressed="${mode===value}"`)).join('')}</div><div class="candidate-row" data-candidates aria-label="Kandydaci do zapisu"></div>
    ${mode==='native'?'<p class="quiet">Możesz wkleić tekst lub użyć japońskiej klawiatury telefonu.</p>':`<div class="keyboard-keys ${mode}">${keys.map(makeKey).join('')}</div><div class="key-tools">${action(ui.katakana?'カタカナ':'ひらがな','key-script','key')}${mode==='kana'?action(ui.kanaExtended?'Podstawowe':'Rozszerzone','key-extended','key'):''}${['ー','0','1','2','3','4','5','6','7','8','9'].map(makeKey).join('')}${action('⌫','key-delete','key','aria-label="Usuń znak"')}</div>`}</div>`;
}

function feedbackBox(feedback) {
  return `<aside class="feedback ${esc(feedback.outcome)}" role="status"><div><span class="badge ${feedback.outcome==='correct'?'moss':'amber'}">${icon(feedback.outcome==='correct'?'check':'bulb',19)}</span><div><b>${feedback.outcome==='correct'?'Dobrze':feedback.outcome==='unknown'?'Sprawdź wariant':'Przyjrzyjmy się temu'}</b><p>${esc(feedback.message)}</p></div></div>${feedback.entry ? pair(feedback.entry,{readings:true}) : ''}${feedback.outcome==='unknown' && !feedback.noted?action('Zapisz wariant do sprawdzenia','note-answer','secondary'):''}${feedback.noted?'<p>Zapisano w Twoich uwagach.</p>':''}</aside>`;
}

function hintFor(task,day) {
  if (task.kind==='script-review') return `<aside class="rule-note"><b>Podpowiedź</b><p>${esc(reviewChoice(task).answer.pl)}</p></aside>`;
  if (task.kind==='game-review') return `<aside class="rule-note"><b>Podpowiedź</b>${pair(reviewChoice(task).answer,{readings:true})}</aside>`;
  const line = task.kind==='mission' ? day.mission.options[0] : task.kind==='word' ? currentWord(task.word) : day.drills[task.index];
  return line ? `<aside class="rule-note"><b>Podpowiedź</b>${pair(line,{readings:true})}<p>${esc(day.contrast)}</p></aside>` : '';
}
