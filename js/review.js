export const HOUR = 3_600_000;
const intervals = [3, 7, 14, 30, 60];
const MAX_EVENTS = 20_000;

export function recordAttempt(state, task, outcome, options = {}, now = Date.now()) {
  if (!task.unit) return;
  const variant = String(task.variant ?? task.id);
  const practice = Boolean(options.practice);
  const helped = Boolean(options.helped);
  const seq = (state.events.at(-1)?.seq ?? 0) + 1;
  const prev = state.units[task.unit];
  const event = { key: task.unit, variant, outcome, helped, practice, at: now, seq, rule: 1 };
  state.events.push(event);
  if (state.events.length > MAX_EVENTS) state.events.splice(0, state.events.length - MAX_EVENTS);
  if (practice || outcome === 'unknown' || outcome === 'self') return;
  const item = prev ?? { hits: 0, stage: 0, variants: [], failures: 0, last: 0, lastSeq: -3, due: null, mastered: false };
  state.units[task.unit] = item;
  if (now < item.last || (item.due !== null && now < item.due)) return;
  if (helped) {
    if (item.due !== null && item.due <= now) item.due = now + 24 * HOUR;
    return;
  }
  if (outcome === 'correct') {
    if (item.hits < 3) {
      if (seq - item.lastSeq < 3 || item.variants.includes(variant)) return;
      item.variants.push(variant);
      item.hits += 1;
    } else {
      item.stage = Math.min(item.stage + 1, intervals.length - 1);
      item.mastered = true;
      item.everMastered = true;
    }
    item.last = now;
    item.lastSeq = seq;
    item.failures = 0;
    item.due = item.hits === 3 ? now + intervals[item.stage] * 24 * HOUR : null;
  } else if (outcome === 'incorrect') {
    if (item.hits === 3) {
      item.failures += 1;
      item.stage = Math.max(0, item.stage - 1);
      item.mastered = false;
      item.due = now + 24 * HOUR;
      if (item.failures >= 2) {
        item.hits = 1;
        item.variants = [variant];
      }
    }
    item.last = now;
    item.lastSeq = seq;
  }
}

export function dueUnits(state, now = Date.now()) {
  return Object.entries(state.units).filter(([, item]) => item.due !== null && item.due <= now)
    .sort((a,b) => Number(a[1].stage) - Number(b[1].stage) || a[1].due - b[1].due);
}

export function wordStatus(state, key) {
  const tracked = ['reading','listening','production'].map(skill => state.units[`${key}:${skill}`]).filter(Boolean);
  if (tracked.some(item => item.mastered)) return 'opanowane';
  if (tracked.some(item => item.hits > 0)) return 'ćwiczone';
  return state.seen[key] ? 'spotkane' : 'w albumie';
}
