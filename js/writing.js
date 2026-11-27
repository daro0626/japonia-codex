import { strokes } from './strokes.js';

const NS = 'http://www.w3.org/2000/svg';
const SIZE = 109;
const distance = (p,q) => Math.hypot(p.x - q.x, p.y - q.y);

export function resample(points, count = 25) {
  if (points.length === 1) return Array(count).fill(points[0]);
  const distances = [0];
  for (let i=1; i<points.length; i+=1) distances.push(distances[i-1] + distance(points[i-1], points[i]));
  const total = distances.at(-1);
  if (!total) return Array(count).fill(points[0]);
  let index = 1;
  return Array.from({ length: count }, (_,sample) => {
    const target = total * sample / (count-1);
    while (distances[index] < target && index < distances.length-1) index += 1;
    const a = points[index-1], b = points[index];
    const ratio = (target-distances[index-1]) / (distances[index]-distances[index-1] || 1);
    return { x: a.x + (b.x-a.x)*ratio, y: a.y + (b.y-a.y)*ratio };
  });
}

const averageError = (a,b) => a.reduce((sum,point,i) => sum + distance(point,b[i]),0) / a.length;

export function checkStroke(raw, reference, tight = false) {
  if (raw.length < 2) return { pass:false, reason:'Kreska jest za krótka.' };
  const drawn = resample(raw);
  const expected = resample(reference);
  const length = expected.slice(1).reduce((sum,p,i) => sum + distance(p,expected[i]),0);
  const drawnLength = drawn.slice(1).reduce((sum,p,i) => sum + distance(p,drawn[i]),0);
  const error = averageError(drawn,expected);
  const reverse = averageError(drawn,expected.slice().reverse());
  const endpoints = Math.max(distance(drawn[0],expected[0]),distance(drawn.at(-1),expected.at(-1)));
  if (length > 10 && reverse + 4 < error) return { pass:false, reason:'Spróbuj poprowadzić kreskę w przeciwnym kierunku.' };
  if (drawnLength < Math.min(length * .35,11)) return { pass:false, reason:'Poprowadź kreskę dalej, w stronę końca wzorca.' };
  if (error > (tight ? 12 : 17) || endpoints > (tight ? 19 : 25)) return { pass:false, reason:'Sprawdź miejsce i kolejność tej kreski.' };
  return { pass:true, error };
}

function element(tag, attributes = {}) {
  const result = document.createElementNS(NS,tag);
  for (const [key,value] of Object.entries(attributes)) result.setAttribute(key,value);
  return result;
}
function samples(path) {
  const length = path.getTotalLength();
  return Array.from({length:41},(_,i) => path.getPointAtLength(length * i/40));
}
function lines(points) { return points.map((p,i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' '); }

export function mountWriting(container, char, { mode, reduced = false, onComplete }) {
  const vectors = strokes[char];
  if (!vectors) return null;
  const svg = element('svg',{viewBox:`0 0 ${SIZE} ${SIZE}`, role:'img','aria-label':`Siatka pisania ${char}`});
  const guides = element('g',{class:'writing-guides'});
  guides.append(element('path',{d:'M0 54.5H109 M54.5 0V109 M0 0L109 109 M109 0L0 109'}));
  const ref = element('g',{class:`writing-reference mode-${mode}`});
  const ink = element('g',{class:'writing-ink'});
  const pathElements = vectors.map(d => element('path',{d}));
  ref.append(...pathElements);
  svg.append(guides,ref,ink);
  container.replaceChildren(svg);
  const model = pathElements.map(samples);
  const dots = element('g',{class:`writing-dots mode-${mode}`});
  model.forEach((p,i) => {
    dots.append(element('circle',{cx:p[0].x, cy:p[0].y, r:2.1}));
    const num = element('text',{x:p[0].x+3,y:p[0].y-2});
    num.textContent = String(i+1);
    dots.append(num);
  });
  svg.insertBefore(dots,ink);
  let finished = [];
  let active = null;
  let mistake = false;
  let assisted = mode !== 'memory';
  let animation = null;
  const measure = event => {
    const bounds = svg.getBoundingClientRect();
    const square = Math.min(bounds.width,bounds.height);
    return {x:(event.clientX-bounds.x-(bounds.width-square)/2)*SIZE/square,y:(event.clientY-bounds.y-(bounds.height-square)/2)*SIZE/square};
  };
  const report = (message,pass = false) => onComplete?.({ done:finished.length === model.length, pass, message, assisted, count:finished.length, total:model.length });
  function finish(event, canceled = false) {
    if (!active || event.pointerId !== active.pointer) return;
    const current = active;
    active = null;
    if (canceled) { current.path.remove(); return; }
    current.points.push(measure(event));
    current.path.setAttribute('d',lines(current.points));
    const result = checkStroke(current.points,model[finished.length],mode === 'memory');
    if (!result.pass) {
      mistake = true;
      assisted = true;
      current.path.classList.add('ink-error');
      setTimeout(() => current.path.remove(),500);
      report(result.reason);
      return;
    }
    finished.push(current.path);
    report(finished.length === vectors.length ? (mistake ? 'Znak zapisany po poprawce.' : 'Znak zapisany.') : `Kreska ${finished.length} z ${vectors.length}.`, true);
  }
  svg.addEventListener('pointerdown',event => {
    if (active || event.button !== 0 || finished.length === model.length) return;
    svg.setPointerCapture(event.pointerId);
    const point = measure(event);
    const path = element('path',{d:lines([point])});
    ink.append(path);
    active = {pointer:event.pointerId,points:[point],path};
  });
  svg.addEventListener('pointermove',event => {
    if (!active || event.pointerId !== active.pointer) return;
    if (active.points.length >= 1600) return;
    const events = event.getCoalescedEvents?.() ?? [];
    active.points.push(...(events.length ? events : [event]).map(measure));
    active.path.setAttribute('d',lines(active.points));
  });
  svg.addEventListener('pointerup',event => finish(event));
  svg.addEventListener('pointercancel',event => finish(event,true));

  return {
    reset() { finished=[]; mistake=false; assisted=mode!=='memory'; ink.replaceChildren(); report('Zacznij od pierwszej kreski.'); },
    undo() { finished.pop()?.remove(); report('Cofnięto ostatnią kreskę.'); },
    reveal() {
      assisted = true;
      report('Włączono wzorzec.');
      animation?.remove();
      animation = element('g',{class:'writing-animation'});
      svg.append(animation);
      for (const [index,d] of vectors.entries()) {
        const path = element('path',{d,pathLength:100});
        path.style.animationDelay = `${reduced ? 0 : index*.48}s`;
        animation.append(path);
      }
      setTimeout(() => animation?.remove(), reduced ? 1800 : vectors.length*480+1450);
    },
    hint() { assisted = true; dots.classList.remove('mode-memory'); report('Pokazano punkty początkowe.'); },
    get done() { return finished.length === vectors.length; },
  };
}
