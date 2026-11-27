import { lessons } from './course/index.js';
import { cashCases, ramenCases, trainCases } from './games.js';
import { tracks } from './scripts.js';

export function audioKey(text, role = 'F') {
  let h = 2166136261;
  for (const char of `${role}|${text}`) h = Math.imul(h ^ char.codePointAt(0), 16777619);
  return `${role.toLowerCase()}-${(h >>> 0).toString(36)}`;
}
export function audioEntries() {
  const voices = [
    ...lessons.flatMap(day => [...day.words, ...day.examples, ...day.drills, ...day.dialogue, ...day.mission.options]),
    ...Object.values(tracks).flatMap(track => track.items.flatMap(item => [
      ...(item.reading && !'っッ'.includes(item.char) ? [{ ja:item.char, reading:item.reading, isolated:true }] : []),
      ...(item.example ? [{ ja:item.example, reading:item.exampleReading }] : []),
    ])),
    ...cashCases.map(item => item.line), ...ramenCases.flatMap(item => [item.line,item.reply]), ...trainCases.map(item => item.line),
  ];
  const entries = new Map();
  for (const { ja, reading, role = 'F', isolated = false } of voices) {
    const key = audioKey(ja,role);
    const current = entries.get(key);
    if (current && current.ja !== ja) throw Error(`Audio key collision: ${ja} and ${current.ja}`);
    if (!current) entries.set(key,{ key, ja, reading, role, isolated });
  }
  return [...entries.values()];
}
