export const coins = [1,5,10,50,100,500,1000];
const numbers = '〇一二三四五六七八九';
const kana = ['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];

export function numberWords(value) {
  let ja = '', reading = '';
  for (const [scale, symbol, label, exceptions] of [
    [1000,'千','せん',{3:'さんぜん',8:'はっせん'}], [100,'百','ひゃく',{3:'さんびゃく',6:'ろっぴゃく',8:'はっぴゃく'}], [10,'十','じゅう',{}],
  ]) {
    const digit = Math.floor(value / scale) % 10;
    if (!digit) continue;
    ja += `${digit === 1 ? '' : numbers[digit]}${symbol}`;
    reading += exceptions[digit] ?? `${digit === 1 ? '' : kana[digit]}${label}`;
  }
  const digit = value % 10;
  if (!ja || digit) { ja += numbers[digit]; reading += kana[digit] || 'れい'; }
  return { ja, reading };
}

export const cashCases = [130,180,300,350,460,570,600,630,700,780,800,870,920,1050,1200,1520].map(amount => {
  const number = numberWords(amount);
  return { amount, line: { ja: `${number.ja}円です。`, reading: `${number.reading}えんです。`, pl: `${amount} jenów.`, role: 'M' } };
});

export const drinks = [
  { key:'tea',name:'herbata',ja:'お茶',reading:'おちゃ', glyph:'tea' }, { key:'water',name:'woda',ja:'水',reading:'みず',glyph:'water' },
  { key:'coffee',name:'kawa',ja:'コーヒー',reading:'こーひー',glyph:'coffee' }, { key:'ramen',name:'ramen',ja:'ラーメン',reading:'らーめん',glyph:'bowl' },
];
const counters = [['一つ','ひとつ'],['二つ','ふたつ'],['三つ','みっつ']];
export const ramenCases = [
  [0,2,1,1], [1,2,0,1], [2,1,0,2], [3,2,1,1], [0,1,2,2], [3,1,2,1], [1,3,0,1], [2,2,3,1], [0,3,1,2], [3,2,2,1], [1,1,3,3], [2,1,1,2],
].map(([a,na,b,nb]) => {
  const target = Object.fromEntries(drinks.map(({key},i) => [key, i === a ? na : i === b ? nb : 0]));
  const given = { ...target, [drinks[a].key]: na > 1 ? na - 1 : 2 };
  const phrase = (index, qty) => [`${drinks[index].ja}を${counters[qty - 1][0]}`,`${drinks[index].reading}を${counters[qty - 1][1]}`];
  const [one,oneReading] = phrase(a,na);
  const [two,twoReading] = phrase(b,nb);
  return {
    target, given, line: { ja:`${one}、${two}お願いします。`,reading:`${oneReading}、${twoReading}おねがいします。`,pl:`Zamówienie · ${na} × ${drinks[a].name}, ${nb} × ${drinks[b].name}.`,role:'F' },
    reply: { ja:`すみません。${drinks[a].ja}は${counters[na-1][0]}です。`,reading:`すみません。${drinks[a].reading}は${counters[na-1][1]}です。`,pl:`Przepraszam, właściwa liczba porcji ${drinks[a].name} to ${na}.`,role:'F' },
  };
});

const places = [['京都','きょうと','Kioto'], ['東京','とうきょう','Tokio'], ['大阪','おおさか','Osaka'], ['奈良','なら','Nara']];
const hours = [[4,'四時','よじ'],[7,'七時','しちじ'],[9,'九時','くじ']];
const minutes = [[0,'',''], [5,'五分','ごふん'], [10,'十分','じゅっぷん'], [30,'半','はん']];
export const trainCases = Array.from({ length:12 }, (_,index) => {
  const place = index % places.length;
  const platform = (index * 2 + 1) % 3 + 1;
  const hour = hours[index % hours.length];
  const minute = minutes[(index + 1) % minutes.length];
  const [name, spoken, pl] = places[place];
  const time = `${String(hour[0]).padStart(2,'0')}:${String(minute[0]).padStart(2,'0')}`;
  const options = [
    { label:name, pl, time, platform, correct:true },
    { label:name, pl, time:time === '07:30' ? '09:00' : '07:30', platform, correct:false },
    { label:name, pl, time, platform:platform % 3 + 1, correct:false },
    { label:places[(place + 1) % places.length][0], pl:places[(place + 1) % places.length][2], time, platform, correct:false },
  ];
  return { options, line:{ja:`${name}行きは${hour[1]}${minute[1]}、${numbers[platform]}番線から出ます。`,reading:`${spoken}ゆきは${hour[2]}${minute[2]}、${kana[platform]}ばんせんからでます。`,pl:`${pl} · ${time} · tor ${platform}.`,role:'M'} };
});

export const gameMeta = {
  cash: { name:'Tacka kasjera', place:'Konbini', glyph:'cash', color:'amber', description:'Usłysz kwotę i połóż właściwe pieniądze na tacce.' },
  ramen: { name:'Pomyłka w zamówieniu', place:'Bar ramen', glyph:'bowl',color:'moss', description:'Odsłuchaj zamówienie i popraw to, co trafiło na tacę.' },
  train: { name:'Ostatni pociąg', place:'Dworzec', glyph:'train',color:'blue', description:'Wyłap godzinę, kierunek i tor z komunikatu.' },
};
