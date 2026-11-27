import { districts, lessonFor } from './course/index.js';
import { nextDay, completion } from './state.js';
import { dueUnits } from './review.js';
import { audioButtons, esc, icon, ja, statusChip } from './ui.js';

const nav = [['town','Miasteczko','home'],['writing','Pismo','pen'],['games','Gry','game'],['album','Album','book']];
export function shell(view, state, title, content) {
  const active = view.startsWith('district-') || view.startsWith('day-') || view === 'garden' ? 'town' : view.startsWith('game-') ? 'games' : view;
  const count = Object.values(state.days).filter(item => item.status === 'done').length;
  const navigation = nav.map(([path,label,shape]) => `<a href="#${path}" class="nav-link ${active === path ? 'active' : ''}" ${active === path ? 'aria-current="page"' : ''}>${icon(shape,20)}<span>${label}</span></a>`).join('');
  return `<div class="app-shell"><aside class="sidebar"><a href="#town" class="brand"><img src="assets/icon-192.png" width="42" height="42" alt=""><span>Moja mała<br><strong>Japonia</strong></span></a>
      <nav aria-label="Główna nawigacja">${navigation}<a href="#settings" class="nav-link ${active === 'settings' ? 'active' : ''}" ${active === 'settings' ? 'aria-current="page"' : ''}>${icon('gear')}<span>Ustawienia</span></a></nav>
      <a class="sidebar-garden" href="#garden"><span class="badge moss">${icon('leaf')}</span><span><b>Ogród</b><small>${count} z 30 dni nauki</small></span>${icon('arrow',15)}</a>
    </aside><div class="main-frame"><header class="topbar"><a class="mobile-brand" href="#town"><img src="assets/icon-192.png" alt="" width="32" height="32"><b>Moja mała Japonia</b></a><span class="crumb">Akari-chō <i></i> ${esc(title)}</span><div class="topbar-actions"><a href="#garden" class="top-progress" aria-label="Ogród, ${count} ukończonych dni">${icon('lantern',19)}<b>${count}</b><span> / 30</span></a><a class="icon-button settings-top" href="#settings" aria-label="Ustawienia">${icon('gear',19)}</a></div></header>
    <main id="main" class="main-content" tabindex="-1">${content}</main></div><nav class="mobile-nav" aria-label="Główna nawigacja mobilna">${navigation}</nav></div>`;
}

function districtForHero(day) { return districts.find(item=>day>=item.first && day<=item.last)?.art ?? 'spring'; }

export function town(state,helpOpen=false) {
  const day = nextDay(state);
  const lesson = lessonFor(day);
  const cleared = Object.values(state.days).filter(item => item.status === 'done').length;
  const due = dueUnits(state);
  const count = due.length;
  const memory = Object.values(state.units).filter(item => item.hits > 0);
  const memoryLights = [...due.map(()=> 'dim'), ...memory.filter(item=>item.mastered && !due.some(([,dueItem])=>dueItem===item)).map(()=> 'lit'), ...memory.filter(item=>!item.mastered && !due.some(([,dueItem])=>dueItem===item)).map(()=> 'learning')].slice(0,5);
  const season = districtForHero(day);
  const open = state.session;
  const finished = cleared === 30;
  const stage = open?.mode === 'placement' ? 'Wznów sprawdzenie poziomu' : 'Wznów spacer';
  return `<section class="town-hero" aria-labelledby="hero-title">
    <div class="hero-art season-${season}" aria-hidden="true"></div><div class="hero-shade" aria-hidden="true"></div><div class="petals" aria-hidden="true">${Array.from({length:11},(_,i) => `<i style="--x:${61+(i*13)%38}%;--d:${(i*7)%13}s;--t:${12+(i*3)%9}s;--s:${4+i%4}px"></i>`).join('')}</div>
    <div class="hero-copy"><p class="hero-label">${icon('lantern',18)} Miasteczko lampionów</p><h1 id="hero-title">Witaj w<br><em>Akari-chō</em></h1><p>Zapalaj światła, odkrywaj miejsca i rozmawiaj po japońsku.</p>
    <div class="hero-actions">${open ? `<button class="button peach" data-do="resume">${icon('play',16)} ${stage}</button>` : state.settings.focusOnly ? `<a href="#writing" class="button peach">${icon('pen',17)} Ćwicz ${state.settings.track === 'kanji' ? 'kanji' : 'pismo'}</a>` : `<button class="button peach" data-do="start" data-day="${day}">${icon('play',16)} ${finished ? 'Wróć do finału' : cleared ? 'Kontynuuj naukę' : 'Zacznij naukę'}</button>`}<a class="button hero-outline" href="#district-0">Zobacz trasę</a></div></div>
    <button type="button" class="hero-tomo" data-do="tomo" aria-expanded="${helpOpen}" aria-controls="tomo-help"><img src="assets/illustracje/tomo.svg" alt="" width="73" height="77"><span>Tomo</span></button>${helpOpen?'<aside id="tomo-help" class="tomo-help" role="status"><b>Powtórz na głos</b><p>Odsłuchaj wzorzec wolniej, odłóż podpowiedź i spróbuj użyć zwrotu w scence.</p></aside>':''}<div class="hero-place">${icon('pin',15)} <span lang="ja">あかり町</span> <span aria-hidden="true">·</span> <span>Akari-chō</span></div>
    </section>
    <div class="dashboard-grid"><section class="panel today-panel" aria-labelledby="today-heading"><div class="section-inline"><div class="kicker">${icon('leaf',16)} Dzisiaj</div><span class="quiet">${icon('clock',16)} ${state.settings.pace === 'short' ? 'ok. 10 min' : state.settings.pace === 'long' ? 'ok. 25 min' : '15–20 min'}</span></div>
    <div class="today-body"><div class="day-emblem" aria-hidden="true"><span lang="ja">${['春','夏','秋','冬'][day < 8 ? 0 : day < 15 ? 1 : day < 22 ? 2 : 3]}</span><b>${String(day).padStart(2,'0')}</b></div><div><p class="day-label">Dzień ${day} z 30</p><h2 id="today-heading">${esc(lesson.title)}</h2><p>${esc(lesson.goal)}</p></div></div>
    <div class="panel-foot"><a href="#day-${day}" class="text-link">Plan lekcji ${icon('arrow',16)}</a>${cleared === 0 ? '<button class="link-button" data-do="placement">Sprawdź, od czego zacząć</button>' : '<a href="#writing" class="link-button">Wybierz tor pisma</a>'}</div></section>
    <section class="panel review-panel" aria-labelledby="review-heading"><span class="badge amber">${icon('lantern',24)}</span><div><h2 id="review-heading">Lampiony pamięci</h2><p>${count ? `Do odświeżenia: ${count} ${count === 1 ? 'karta' : 'kart'}.` : 'Powtórki pojawią się po samodzielnych odpowiedziach.'}</p><button class="text-link" data-do="review">${count ? 'Rozpocznij powtórki' : 'Zajrzyj do kolejki'} ${icon('arrow',16)}</button><div class="memory-lights" aria-label="${count} kart do powtórzenia, ${memory.filter(item=>item.mastered).length} utrwalonych umiejętności">${Array.from({length:5},(_,i)=>`<span class="memory-light ${memoryLights[i] ?? 'empty'}">${icon('lantern',16)}</span>`).join('')}</div></div></section></div>
    <section class="district-section" aria-labelledby="district-heading"><div class="section-inline"><div><h2 id="district-heading">Dzielnice Akari-chō</h2><p>Cztery miejsca, cztery pory roku.</p></div><a class="text-link" href="#garden">${icon('leaf',17)} Zajrzyj do ogrodu</a></div><div class="district-grid">${districts.map((district,index) => districtCard(district,index,state)).join('')}</div></section>`;
}

function districtCard(district,index,state) {
  const days = Array.from({length:district.last-district.first+1},(_,i) => district.first+i);
  const done = days.filter(day => completion(state,day) === 'done').length;
  return `<a href="#district-${index}" class="district-card"><div class="district-art"><img src="assets/illustracje/${district.art}.webp" alt="" width="730" height="479" loading="lazy">${statusChip(district.season,district.color)}</div><div class="district-card-info"><h3>${esc(district.name)}</h3><span>${done}/${days.length}</span></div><div class="district-card-progress" aria-hidden="true"><i style="--part:${done/days.length*100}%"></i></div></a>`;
}

export function districtPage(number,state) {
  const district = districts[number];
  const days = Array.from({length:district.last-district.first+1},(_,i) => district.first+i);
  return `<a class="text-link back-link" href="#town">${icon('back',16)} Miasteczko</a><section class="page-banner ${district.color}"><div><div class="kicker">${icon('pin',17)} ${esc(district.season)} w Akari-chō</div><h1>${esc(district.name)}</h1><p>${esc(district.summary)}</p></div><img src="assets/illustracje/${district.art}.webp" alt="" width="730" height="479"></section>
    <div class="chapter-switch" aria-label="Wszystkie dzielnice">${districts.map((d,i) => `<a class="button ${i === number ? 'primary' : 'secondary'}" href="#district-${i}" ${i===number?'aria-current="page"':''}>${esc(d.name)}</a>`).join('')}</div><section class="lessons-list" aria-label="Lekcje">${days.map(day => {
    const item = lessonFor(day);
    const status = completion(state,day);
    return `<a href="#day-${day}" class="lesson-link"><span class="lesson-number">${String(day).padStart(2,'0')}</span><span><b>${esc(item.title)}</b><small>${esc(item.goal)}</small></span>${status === 'done' ? `<span class="badge moss" aria-label="Ukończone">${icon('check',17)}</span>` : status === 'skipped' ? '<span class="quiet">Pominięte</span>' : icon('arrow',17)}</a>`;
  }).join('')}</section>`;
}

export function dayPage(day,state) {
  const lesson = lessonFor(day);
  const index = districts.findIndex(item => day >= item.first && day <= item.last);
  const district = districts[index];
  const line = [...lesson.drills,...lesson.examples,...lesson.dialogue,...lesson.mission.options].find(item => item.ja === lesson.jp);
  return `<a class="text-link back-link" href="#district-${index}">${icon('back',16)} ${esc(district.name)}</a><section class="page-banner ${district.color}"><div><div class="kicker">Dzień ${day} z 30 ${completion(state,day)==='done'?' · Ukończone':''}</div><h1>${esc(lesson.title)}</h1><p>${esc(lesson.goal)}</p></div><img src="assets/illustracje/${district.art}.webp" alt="" width="730" height="479"></section>
    <section class="panel intro-panel"><div><h2>${esc(lesson.rule)}</h2><p>${esc(lesson.grammar)}</p></div><div class="example-large">${ja(lesson.jp)}${line ? audioButtons(line,true) : ''}</div><div class="actions"><button class="button primary" data-do="start" data-day="${day}">${icon('play',16)} ${completion(state,day)==='done'?'Ucz się ponownie':'Rozpocznij lekcję'}</button>${completion(state,day)==='open'?`<button class="button secondary" data-do="skip-day" data-day="${day}">Znam podstawy</button>`:''}</div></section>`;
}

export function garden(state) {
  const total = Object.values(state.days).filter(day => day.status === 'done').length;
  const mastered = Object.values(state.units).filter(item => item.mastered).length;
  return `<a class="text-link back-link" href="#town">${icon('back',16)} Miasteczko</a><div class="page-heading"><span class="badge moss">${icon('leaf',28)}</span><div><h1>Ogród lampionów</h1><p>Zachowuje ukończone spacery i światła zapamiętane po przerwie.</p></div></div><div class="garden-overview panel"><div><strong>${total}<span>/30</span></strong><small>Ukończone dni</small></div><div><strong>${mastered}</strong><small>Utrwalone umiejętności</small></div><div><strong>${Object.values(state.games).reduce((sum,value)=>sum+value,0)}</strong><small>Udane rundy gier</small></div></div><div class="district-grid garden-grid">${districts.map((d,i)=>districtCard(d,i,state)).join('')}</div><section class="panel lantern-panel"><h2>Światła z lekcji</h2><div class="lantern-grid">${Array.from({length:30},(_,i)=>`<a href="#day-${i+1}" class="lantern-tile ${completion(state,i+1)}" aria-label="Dzień ${i+1}: ${completion(state,i+1)==='done'?'ukończony':completion(state,i+1)==='skipped'?'pominięty':'otwarty'}">${icon('lantern',26)}<span>${i+1}</span></a>`).join('')}</div></section>`;
}
