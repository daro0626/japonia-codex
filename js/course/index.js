import week1 from './week1.js';
import week2 from './week2.js';
import week3 from './week3.js';
import week4 from './week4.js';
import finale from './finale.js';

export const lessons = [...week1, ...week2, ...week3, ...week4, ...finale];
export const districts = [
  { name: 'Przyjazd', season: 'Wiosna', jp: '春', first: 1, last: 7, art: 'spring', color: 'rose', summary: 'Pierwsze rozmowy, liczby i szukanie drogi.' },
  { name: 'Konbini', season: 'Lato', jp: '夏', first: 8, last: 14, art: 'summer', color: 'amber', summary: 'Zakupy, zamówienia i rozmowa przy kasie.' },
  { name: 'Bar ramen', season: 'Jesień', jp: '秋', first: 15, last: 21, art: 'autumn', color: 'moss', summary: 'Posiłek, preferencje, skład i rachunek.' },
  { name: 'Dworzec', season: 'Zima', jp: '冬', first: 22, last: 30, art: 'winter', color: 'blue', summary: 'Bilety, godziny, kierunki i wielka podróż.' },
];
export const districtFor = day => districts.find(district => day >= district.first && day <= district.last) ?? districts[0];
export const lessonFor = day => lessons[day - 1];
export const allWords = [...new Map(lessons.flatMap(day => day.words.map(word => [wordKey(word), { ...word, day: day.id }]))).values()];

export function wordKey(word) {
  return `word:${word.ja}:${word.reading}`;
}
