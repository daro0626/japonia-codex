export const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const shapes = {
  home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3Z"/>',
  pen:'<path d="m4 20 4-.9L20 7l-4-4L4 15l-.9 4Zm9-14 4 4M4 22h16"/>',
  game:'<path d="M7 7h10c3 0 4 3 5 7s-1 6-4 4l-3-3H9l-3 3c-3 2-5 0-4-4s2-7 5-7Zm1 3v5m-2.5-2.5h5m6-1.5h.01m2 2h.01"/>',
  book:'<path d="M4 4h6c1 0 2 1 2 2 0-1 1-2 2-2h6v15h-6c-1 0-2 1-2 2 0-1-1-2-2-2H4Zm8 2v15M7 8h2m6 0h2"/>',
  gear:'<path d="m10 3-.6 2.3-2.1 1.2-2.3-.6-2 3.4 1.7 1.7v2L3 14.7l2 3.4 2.3-.6 2.1 1.2.6 2.3h4l.6-2.3 2.1-1.2 2.3.6 2-3.4-1.7-1.7v-2L21 9.3l-2-3.4-2.3.6-2.1-1.2L14 3Z"/><circle cx="12" cy="12" r="3"/>',
  lantern:'<path d="M12 2v3m0 14v3m-3 0h6"/><rect x="5" y="5" width="14" height="14" rx="5"/><path d="M6 10h12M6 14h12"/>',
  star:'<path d="m12 2 2.8 6.8 7.2.6-5.5 4.8 1.8 7-6.3-3.8-6.3 3.8 1.8-7L2 9.4l7.2-.6Z"/>',
  play:'<path d="m8 4 12 8-12 8Z"/>',
  pause:'<path d="M8 5v14m8-14v14"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3Zm13 .5a4 4 0 0 1 0 5m2.5-8a8 8 0 0 1 0 11"/>',
  slow:'<path d="M6 15c0-4 2-7 6-7s6 3 6 7v1H6Zm12 0h3v1m-15-1H3m6 1v3m6-3v3M9 11h6m-3-3v8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  repeat:'<path d="M3 9h14l-3-3m3 3-3 3M21 15H7l3 3m-3-3 3-3"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  leaf:'<path d="M20 4C8 3 4 11 7 17c6 3 14-1 13-13ZM4 20l9-9"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  shop:'<path d="M3 8h18l-2-4H5Zm0 0v4a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V8M5 16v4h14v-4m-9 4v-4h4v4"/>',
  bowl:'<path d="M3 12h18a9 9 0 0 1-18 0Zm6 9h6M9 9c-2-2 2-2 0-5m6 5c-2-2 2-2 0-5"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 10h14M9 18l-3 3m9-3 3 3M9 14h.01M15 14h.01"/>',
  cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 12h1m12 0h1"/>',
  tea:'<path d="M5 8h14l-2 11H7Zm3-2c-1-2 2-2 1-4m5 4c-1-2 2-2 1-4"/>',
  water:'<path d="M12 3c2 4 6 7 6 11a6 6 0 0 1-12 0c0-4 4-7 6-11Z"/>',
  coffee:'<path d="M4 7h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Zm13 2h3a2 2 0 0 1 0 4h-3M3 21h17"/>',
  mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  flower:'<path d="M12 9C9 3 14 2 15 5l1 3c5-3 7 2 4 4l-3 1c4 4 0 7-3 5l-2-2c-2 5-7 3-6-1l2-2C2 13 3 8 7 8Z"/><circle cx="12" cy="12" r="1.5"/>',
  arrow:'<path d="m9 6 6 6-6 6"/>',
  back:'<path d="m15 6-6 6 6 6"/>',
  minus:'<path d="M6 12h12"/>',
  plus:'<path d="M6 12h12m-6-6v12"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  bulb:'<path d="M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7Zm1 3h6m-5 3h4"/>',
  keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M5 10h1m3 0h1m3 0h1m3 0h1M6 14h12"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
};
export function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] ?? shapes.lantern}</svg>`;
}
export const ja = (value, className='') => `<span lang="ja" class="jp ${className}">${esc(value)}</span>`;
export const statusChip = (text,color='rose') => `<span class="chip ${color}">${esc(text)}</span>`;
export function audioButtons(line, compact = false) {
  if (!line?.ja) return '';
  const role = line.role === 'M' ? 'M' : 'F';
  return `<span class="audio-pair"><button type="button" class="audio-button" data-audio="${esc(line.ja)}" data-role="${role}" aria-label="Odsłuchaj w normalnym tempie">${icon('sound',18)}${compact ? '' : '<span>Odsłuchaj</span>'}</button><button type="button" class="audio-button" data-audio="${esc(line.ja)}" data-role="${role}" data-slow="1" aria-label="Odsłuchaj wolniej">${icon('slow',18)}${compact ? '' : '<span>Wolniej</span>'}</button></span>`;
}
export function pair(line,{audio=true,readings=false} = {}) {
  return `<div class="language-line"><div>${ja(line.ja)}${readings && line.reading !== line.ja ? `<small lang="ja" class="reading">${esc(line.reading)}</small>` : ''}<p>${esc(line.pl)}</p></div>${audio ? audioButtons(line,true) : ''}</div>`;
}
