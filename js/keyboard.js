import { kanaRows, toKatakana, toHiragana } from './scripts.js';

const romaji = new Map(kanaRows('hiragana',true).flat().map(({char,roma}) => [roma,char]));
for (const [alias, char] of Object.entries({ si:'し',ti:'ち',tu:'つ',hu:'ふ',zi:'じ',di:'ぢ',du:'づ',nn:'ん','n\'':'ん', ltu:'っ',ltsu:'っ', fu:'ふ', ja:'じゃ',ju:'じゅ',jo:'じょ',she:'しぇ',je:'じぇ',che:'ちぇ',thi:'てぃ',dhi:'でぃ',fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',wi:'うぃ',we:'うぇ',who:'うぉ',wo:'を','-':'ー' })) romaji.set(alias,char);
for (const [stem, first] of Object.entries({k:'き',g:'ぎ',sh:'し',sy:'し',j:'じ',jy:'じ',z:'じ',ch:'ち',cy:'ち',ty:'ち',ny:'に',hy:'ひ',by:'び',py:'ぴ',my:'み',ry:'り',ky:'き',gy:'ぎ'})) {
  if (stem.length === 1 && !['j'].includes(stem)) continue;
  for (const [vowel,small] of Object.entries({a:'ゃ',u:'ゅ',o:'ょ'})) romaji.set(`${stem}${vowel}`,`${first}${small}`);
}
for (const [key,value] of [['la','ぁ'],['li','ぃ'],['lu','ぅ'],['le','ぇ'],['lo','ぉ'],['lya','ゃ'],['lyu','ゅ'],['lyo','ょ']]) romaji.set(key,value);
const lengths = [...new Set([...romaji.keys()].map(key => key.length))].sort((a,b) => b-a);

export function convertRomaji(value, { katakana = false, final = false } = {}) {
  const text = value.toLowerCase();
  let output = '';
  for (let i=0; i<text.length;) {
    const char = text[i];
    const next = text[i+1] ?? '';
    if (char === 'n' && next === 'n' && !text[i+2] && !final) { output += 'nn'; break; }
    if (char === 'n' && next === 'n' && /^[aiueoy]$/.test(text[i+2] ?? '')) { output += 'ん'; i += 1; continue; }
    if (char === next && /[bcdfghjklmpqrstvwxyz]/.test(char)) { output += 'っ'; i += 1; continue; }
    if (char === 'n' && (next && !/[aiueoyn']/.test(next) || !next && final)) { output += 'ん'; i+=1; continue; }
    const match = lengths.map(size => text.slice(i,i+size)).find(key => key !== 'n' && romaji.has(key));
    if (match) { output += romaji.get(match); i += match.length; continue; }
    output += char;
    i += 1;
  }
  return katakana ? toKatakana(output) : output;
}

export function chooseCandidates(text, entries) {
  const value = toHiragana(text).normalize('NFKC');
  return entries.filter(entry => entry.ja !== entry.reading && value.endsWith(toHiragana(entry.reading)))
    .sort((a,b) => b.reading.length-a.reading.length).slice(0,6);
}
