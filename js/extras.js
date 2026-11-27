import { allWords, wordKey } from './course/index.js';
import { tracks, writingWords } from './scripts.js';
import { strokes } from './strokes.js';
import { wordStatus } from './review.js';
import { cashCases, coins, ramenCases, drinks, gameMeta, trainCases } from './games.js';
import { audioButtons, esc, icon, ja, pair, statusChip } from './ui.js';
import { shuffle } from './exercises.js';
import { writingPanel } from './lesson-view.js';

export function heading(title,summary,glyph,color='rose') {
  return `<div class="page-heading"><span class="badge ${color}">${icon(glyph,28)}</span><div><h1>${esc(title)}</h1><p>${esc(summary)}</p></div></div>`;
}
const button = (text,command,attrs='',style='primary')=>`<button class="button ${style}" type="button" data-do="${command}" ${attrs}>${text}</button>`;

export function academy(state,ui) {
  const trackName = state.settings.track;
  const track = tracks[trackName];
  const tabs = Object.entries(tracks).map(([key,value])=>button(`<span lang="ja">${esc(value.label)}</span> ${esc(value.title)}`,'choose-track',`data-track="${key}" aria-pressed="${key===trackName}"`,key===trackName?'primary':'secondary')).join('');
  const tracked = track.items.filter(item => state.units[`script:${trackName}:${item.char}`]?.hits || state.units[`script:${trackName}:${item.char}:reading`]?.hits).length;
  if (ui.practice) {
    const selected = track.items.find(x=>x.char===ui.practice);
    return `<button class="text-link back-link" data-do="exit-practice">${icon('back',16)} ${esc(track.title)}</button><div class="practice-layout"><section class="panel write-card"><h1>${ui.practice.length>1?'Zapisz słowo lub liczbę':'Zapisz znak'}</h1>${writingPanel(ui.practice,ui.drawMode,ui.drawIndex,ui.drawMessage,false,trackName)}</section><aside class="panel writing-sidebar"><h2>${esc(track.title)}</h2>${selected&&ui.drawMode!=='memory'?`<div class="practice-symbol">${ja(selected.char)}</div><p>${esc(selected.pl)}</p>${selected.example?pair({ja:selected.example,reading:selected.exampleReading,pl:selected.examplePl},{readings:true}):''}`:'<p>Przepisuj po jednym znaku. Kiedy wszystkie są gotowe, zapisz próbę.</p>'}<ul>${track.rules.map(rule=>`<li>${esc(rule)}</li>`).join('')}</ul></aside></div>`;
  }
  if (ui.scriptQuiz) return readingQuiz(track,ui);
  const available = track.items.filter(item => ui.extended ? !item.base : item.base);
  const set = writingWords[ui.numberPractice ? 'numbers' : trackName];
  return `${heading('Szkoła pisma','Wybierz własną ścieżkę, ćwicz palcem i wracaj do znaków w swoim tempie.','pen')}
    <div class="chapter-switch" aria-label="Tory pisma">${tabs}</div><div class="practice-layout"><section class="panel writing-selection"><div class="section-inline"><div><h2>${esc(track.title)} ${ja(track.label)}</h2><p>${esc(track.description)}</p></div>${statusChip(`${tracked}/${track.items.length} ćwiczonych`,track.theme)}</div>
    <div class="actions writing-actions">${button('Ćwicz czytanie','start-script-quiz')}${button(state.settings.focusOnly ? 'Połącz pismo z kursem' : 'Skup się na tym torze','focus-track',`aria-pressed="${state.settings.focusOnly}"`,'secondary')}</div>
    ${trackName !== 'kanji' ? `<div class="segment"><button data-do="show-basic" aria-pressed="${!ui.extended}">46 podstawowych</button><button data-do="show-extended" aria-pressed="${ui.extended}">Rozszerzenia</button></div>` : '<p class="quiet">Złota kropka wskazuje znaki zalecane na pierwszy zapis.</p>'}
    <div class="character-grid">${available.map(item=>`<button type="button" class="character ${state.units[`script:${trackName}:${item.char}`]?.mastered?'learned':''}" data-do="practice" data-target="${esc(item.char)}" aria-label="Ćwicz ${esc(item.char)}, ${esc(item.pl)}">${ja(item.char)}<small>${esc(item.pl)}</small>${trackName==='kanji'&&item.writeFirst?'<i aria-hidden="true"></i>':''}</button>`).join('')}</div></section>
    <aside class="panel writing-sidebar"><h2>Zapis w użyciu</h2><div class="segment"><button data-do="writing-words" aria-pressed="${!ui.numberPractice}">Słowa</button><button data-do="writing-numbers" aria-pressed="${ui.numberPractice}">Cyfry</button></div><div class="word-tiles">${set.map(chars=>button(ja(chars),'practice',`data-target="${esc(chars)}"`,'token')).join('')}</div><h3>Zasady i pułapki</h3><ul>${track.rules.map(rule=>`<li>${esc(rule)}</li>`).join('')}</ul></aside></div>`;
}

function readingQuiz(track,ui) {
  const question = ui.scriptQuiz.questions[ui.scriptQuiz.index];
  if (!question) return `${heading('Próba ukończona',`${ui.scriptQuiz.score} poprawnych odpowiedzi z ${ui.scriptQuiz.questions.length}.`,'check','moss')}${button('Wróć do ścieżki','exit-quiz')}`;
  const options = shuffle([question,...shuffle(track.items,ui.scriptQuiz.index+16).filter(x=>x.char!==question.char&&x.pl!==question.pl).slice(0,3)],ui.scriptQuiz.index+23);
  const audio = question.example && question.example.includes(question.char) ? {ja:question.example} : null;
  return `<button class="text-link back-link" data-do="exit-quiz">${icon('back',16)} Wróć do ścieżki</button><section class="panel standalone-quiz"><div class="kicker">${esc(track.title)} · ${ui.scriptQuiz.index+1}/${ui.scriptQuiz.questions.length}</div><h1>Wybierz znaczenie lub dźwięk</h1><div class="quiz-prompt">${ja(question.char)}</div><div class="choice-grid">${options.map(item=>button(esc(item.pl),'script-answer',`data-answer="${item.char===question.char}" ${ui.scriptQuiz.feedback?'disabled':''}`,'choice')).join('')}</div>${ui.scriptQuiz.feedback?`<div class="feedback ${ui.scriptQuiz.feedback==='correct'?'correct':'incorrect'}"><b>${esc(question.pl)}</b>${question.example ? `<p>${ja(question.example)} · ${esc(question.examplePl)}</p>`:''}${audio?audioButtons(audio,true):''}</div>${button('Dalej','next-script-question')}`:''}</section>`;
}

export function album(state,ui) {
  return `${heading('Album słów','Zachowaj przydatne słowa, wracaj do wymowy i sprawdzaj swój postęp.','book','amber')}
    <div class="album-bar panel"><label class="search-field">${icon('search',20)}<input data-album-search type="search" aria-label="Szukaj w albumie" placeholder="Szukaj po polsku lub japońsku" value="${esc(ui.filter)}"></label><div class="segment">${[['all','Wszystkie'],['seen','Spotkane'],['saved','Zapisane']].map(([key,value])=>`<button type="button" data-do="album-filter" data-filter="${key}" aria-pressed="${ui.album===key}">${value}</button>`).join('')}</div></div><div data-album-results>${albumResults(state,ui)}</div>`;
}
export function albumResults(state,ui) {
  const query = ui.filter.trim().toLocaleLowerCase('pl');
  const filtered = allWords.filter(word => (ui.album==='all' || (ui.album==='seen' ? state.seen[wordKey(word)] : state.saved.includes(wordKey(word)))) && [word.ja,word.reading,word.pl].some(str=>str.toLocaleLowerCase('pl').includes(query)));
  const count = Math.min(ui.albumLimit,filtered.length);
  return `<p class="quiet album-count">${filtered.length} słów i zwrotów</p><div class="album-grid">${filtered.slice(0,count).map(word=>{
    const key = wordKey(word), saved = state.saved.includes(key), status = wordStatus(state,key);
    return `<article class="panel album-card"><div class="section-inline">${statusChip(status,status==='opanowane'?'moss':status==='ćwiczone'?'blue':'amber')}<button type="button" class="icon-button ${saved?'saved':''}" data-do="save-word" data-word="${esc(key)}" aria-pressed="${saved}" aria-label="${saved?'Usuń z zapisanych':'Zapisz w albumie'}">${icon('star',18)}</button></div><h2>${ja(word.ja)}</h2><small lang="ja">${esc(word.reading)}</small><p>${esc(word.pl)}</p><div class="section-inline">${audioButtons(word,true)}<a class="quiet" href="#day-${word.day}">Dzień ${word.day}</a></div></article>`;
  }).join('')}</div>${count<filtered.length?button('Pokaż kolejne','album-more','','secondary'):''}${!count?'<div class="panel empty-state">Brak pasujących słów.</div>':''}`;
}

const gameData = { cash:cashCases, ramen:ramenCases, train:trainCases };
export function createGame(key,index) {
  return { key,index:index%gameData[key].length, wallet:[], tray:null, choice:null, started:false, help:false, assisted:false, feedback:null, solved:false, switched:false };
}
export function gameItem(game) { return gameData[game.key][game.index]; }
export function gamesPage(state) {
  return `${heading('Gry w miasteczku','Ćwicz japoński przy kasie, w barze i na dworcu.','game','blue')}<div class="game-cards">${Object.entries(gameMeta).map(([key,item])=>`<a class="game-card panel" href="#game-${key}"><div class="game-cover ${item.color}"><span class="game-big-icon">${icon(item.glyph,48)}</span><span class="chip ${item.color}">${esc(item.place)}</span></div><div class="game-copy"><h2>${esc(item.name)}</h2><p>${esc(item.description)}</p><div class="section-inline"><b>${state.games[key]??0} udanych rund</b>${icon('arrow',18)}</div></div></a>`).join('')}</div>`;
}
export function gamePage(game) {
  const {key, index} = game;
  const item = gameItem(game);
  const meta = gameMeta[key];
  const score = game.wallet.reduce((total,coin)=>total+coin,0);
  const tray = game.tray ?? item.given;
  const disabled = game.solved?'disabled':'';
  let interaction = '';
  if (key==='cash') interaction = `<div class="game-tray"><div><small>Na tacce</small><strong>${score} ¥</strong></div><div class="tray-coins">${game.wallet.length?game.wallet.map((coin,i)=>`<button type="button" class="coin ${coin===1000?'bill':''}" data-do="remove-coin" data-index="${i}" aria-label="Usuń ${coin} jenów" ${disabled}>${coin}</button>`).join(''):'<span>Dotknij monet, aby je dołożyć.</span>'}</div></div><div class="coins">${coins.map(coin=>`<button type="button" class="coin ${coin===1000?'bill':''}" data-do="add-coin" data-coin="${coin}" ${disabled}>${coin} <small>¥</small></button>`).join('')}</div>`;
  if (key==='ramen') interaction = `<div class="menu-tray">${drinks.map(product=>`<div class="tray-item"><div class="tray-object ${tray[product.key]?'present':''}">${icon(product.glyph,38)}<b>${tray[product.key]}</b></div><span>${ja(product.ja)}</span><small>${esc(product.name)}</small><div class="qty">${button(icon('minus',15),'change-tray',`data-product="${product.key}" data-increment="-1" aria-label="Usuń: ${product.name}" ${disabled}`,'secondary')}${button(icon('plus',15),'change-tray',`data-product="${product.key}" data-increment="1" aria-label="Dodaj: ${product.name}" ${disabled}`,'secondary')}</div></div>`).join('')}</div>`;
  if (key==='train') interaction = `<div class="train-boards">${shuffle(item.options,index+2).map(route=>`<button class="rail-route ${game.choice===item.options.indexOf(route)?'selected':''}" type="button" data-do="route" data-option="${item.options.indexOf(route)}" aria-pressed="${game.choice===item.options.indexOf(route)}" ${disabled}><b>${route.time}</b><span>${ja(route.label)}<small>${esc(route.pl)}</small></span><i>Tor ${route.platform}</i></button>`).join('')}</div>`;
  return `<a class="text-link back-link" href="#games">${icon('back',16)} Gry</a>${heading(meta.name,meta.description,meta.glyph,meta.color)}<section class="panel game-board"><div class="section-inline"><div class="kicker">${icon('pin',17)} ${esc(meta.place)}</div><span class="quiet">Runda ${index+1} z ${gameData[key].length}</span></div><div class="game-audio"><strong>${key==='cash'?'Ile trzeba zapłacić?':key==='ramen'?'Czego brakuje albo co się nie zgadza?':'Który pociąg odpowiada komunikatowi?'}</strong>${audioButtons(item.line)}<button type="button" class="text-link" data-do="game-hint" aria-expanded="${game.help}">${game.help?'Ukryj tekst':'Pokaż zapis komunikatu'}</button>${game.help?pair(item.line,{audio:false,readings:true}):''}</div>${interaction}${game.feedback?`<div class="feedback ${game.solved?'correct':'incorrect'}" role="status"><b>${esc(game.feedback)}</b>${game.solved&&item.reply?pair(item.reply,{readings:true}):''}</div>`:''}<div class="actions">${game.solved?button('Następna runda','next-game'):button('Sprawdź','check-game')}${key==='cash'&&!game.solved?button('Wyczyść tackę','reset-wallet','','secondary'):''}</div></section>`;
}

export function settings(state, mode, ui) {
  return `${heading('Ustawienia','Dopasuj naukę i zachowaj kopię swoich postępów.','gear','moss')}
    <div class="settings-grid"><section class="panel settings-card"><h2>Twój spacer</h2><label class="settings-row"><span><b>Długość sesji</b><small>Zmienia porcję nowości i liczbę powtórek.</small></span><select data-setting="pace"><option value="short" ${state.settings.pace==='short'?'selected':''}>Krótsza</option><option value="standard" ${state.settings.pace==='standard'?'selected':''}>Standard</option><option value="long" ${state.settings.pace==='long'?'selected':''}>Dłuższa</option></select></label><label class="settings-row"><span><b>Pokazuj odczyty</b><small>Odczyty kana i napisy w dialogach.</small></span><input type="checkbox" data-setting="showReadings" ${state.settings.showReadings?'checked':''}></label><label class="settings-row"><span><b>Graj mimo wyciszenia</b><small>Zależy od obsługi sesji audio w przeglądarce.</small></span><input type="checkbox" data-setting="audioOverride" ${state.settings.audioOverride?'checked':''}></label></section>
    <section class="panel settings-card"><h2>Kopia postępu</h2><p>${mode==='memory'?'Magazyn przeglądarki jest niedostępny. Zapisz kopię przed opuszczeniem strony.':'Postęp jest przechowywany lokalnie w tej przeglądarce. Kopia pomaga przy zmianie telefonu lub przejściu z Safari do ikony.'}</p><div class="actions">${button(icon('download',18)+' Pobierz kopię','export-backup')}${button('Przywróć kopię','import-choose','','secondary')}<input hidden type="file" data-import-input accept="application/json,.json"></div>${ui.pendingCopy?`<div class="rule-note"><b>${Object.keys(ui.pendingCopy.days).length} dni w kopii</b><p>Przywrócenie zastąpi obecny postęp.</p><div class="actions">${button('Przywróć postęp','restore-backup')}${button('Anuluj','cancel-import','','secondary')}</div></div>`:''}</section>
    <section class="panel settings-card"><h2>Używaj na iPhonie</h2><p>Otwórz kurs w Safari. Jeśli chcesz mieć ikonę, wybierz Udostępnij i Dodaj do ekranu początkowego. Aby przenieść wcześniejszy postęp, pobierz kopię w Safari i przywróć ją po otwarciu ikony.</p><p>Kurs i wcześniej odtworzone klipy mogą działać offline po zakończonym pierwszym wczytaniu.</p>${button('Przygotuj ten tydzień offline','prepare-offline','','secondary')}<p class="quiet" data-offline-status>${esc(ui.offlineStatus)}</p></section>
    <section class="panel settings-card"><h2>O aplikacji</h2><p>Moja mała Japonia · fikcyjne miasteczko Akari-chō. Materiał przygotowano z pomocą AI i źródeł językowych, bez recenzji native speakera. Nagrania wzorcowe są syntetyczne.</p><div class="links-list"><a href="./assets/licencje/audio.md">Źródła głosów i nagrań</a><a href="./assets/licencje/KanjiVG.txt">KanjiVG · kolejność kresek</a><a href="./assets/licencje/zrodla.md">Język, ilustracje i przypisania</a></div>${state.notes.length?button(`Pobierz uwagi (${state.notes.length})`,'export-notes','','secondary'):''}</section></div>`;
}
