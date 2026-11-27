export const culturalSources = Object.freeze({
  starter: 'https://www.irodori.jpf.go.jp/en/starter/pdf.html',
  eating: 'https://www.japan.travel/en/guide/japanese-dining-etiquette/',
  transport: 'https://www.japan.travel/en/plan/getting-around/',
  trains: 'https://global.jr-central.co.jp/en/tickets/',
  money: 'https://www.boj.or.jp/en/note_tfjgs/note/valid/issue.htm',
  seasons: 'https://www.japan.travel/en/guide/',
  kana: 'https://www.irodori.jpf.go.jp/en/resources.html',
  hanami: 'https://www.japan.travel/en/see-and-do/cherry-blossom-forecast/',
  konbini: 'https://www.japan.travel/en/japan-magazine/2002_konbini/',
  ramen: 'https://www.japan.travel/en/guide/ramen/',
  ingredients: 'https://www.japan.travel/en/guide/vegetarian-guide/',
  rail: 'https://www.japan.travel/en/guide/traveling-by-rail/',
  ekiben: 'https://www.japan.travel/en/guide/experience-japans-local-ekiben-culture/',
});

export function entry(row) {
  const [ja, reading, pl, tokens, aliases, ...notes] = row.split('|').map(value => value.trim());
  return { ja, reading, pl, tokens: tokens ? tokens.split(' ') : [], aliases: aliases ? aliases.split('~') : [], note: notes.filter(Boolean).join(' ') };
}

function rows(block) {
  return block.trim().split('\n').map(row => row.trim()).filter(Boolean);
}

export function lesson(data) {
  const parsed = {
    ...data,
    words: rows(data.words).map((row, index) => ({ ...entry(row), active: index < (data.active ?? 5) })),
    examples: rows(data.examples).map(entry),
    dialogue: rows(data.dialogue).map(row => ({ role: row[0], ...entry(row.slice(2)) })),
    drills: rows(data.drills).map(entry),
    mission: {
      prompt: data.mission[0],
      options: data.mission.slice(1).map((row, index) => ({ ...entry(row), correct: index === 0 })),
    },
    culture: { text: data.culture[0], source: culturalSources[data.culture[1]] },
    review: { status: 'redakcja AI · odniesienie źródłowe', source: culturalSources.starter },
  };
  return Object.freeze(parsed);
}
