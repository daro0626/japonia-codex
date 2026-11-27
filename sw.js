/* The packaging script changes this cache tag when the offline shell changes. */
const SHELL = 'akari-codex-shell-29f0aaaefac1';
const MEDIA = 'akari-codex-media-v1';
const files = [
  './','./index.html','./styles.css','./fonts.css','./manifest.webmanifest',
  './assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable.png',
  './assets/fonts/dm-sans-latin.woff2','./assets/fonts/dm-sans-latin-ext.woff2',
  './assets/illustracje/tomo.svg','./assets/illustracje/akari-hero.webp','./assets/illustracje/spring.webp','./assets/illustracje/summer.webp','./assets/illustracje/autumn.webp','./assets/illustracje/winter.webp',
  './js/main.js','./js/state.js','./js/review.js','./js/exercises.js','./js/scripts.js','./js/strokes.js','./js/writing.js','./js/keyboard.js','./js/games.js',
  './js/audio.js','./js/audio-assets.js','./js/audio-data.js','./js/town.js','./js/ui.js','./js/lesson-view.js','./js/extras.js','./js/session-utils.js',
  './js/course/index.js','./js/course/schema.js','./js/course/week1.js','./js/course/week2.js','./js/course/week3.js','./js/course/week4.js','./js/course/finale.js',
  './assets/licencje/audio.md','./assets/licencje/zrodla.md','./assets/licencje/KanjiVG.txt','./assets/licencje/DM-Sans-OFL.txt',
];
self.addEventListener('install', event => event.waitUntil(caches.open(SHELL).then(cache => cache.addAll(files))));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('akari-codex-shell-')&&key!==SHELL).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));

async function audioResponse(request) {
  const cache = await caches.open(MEDIA);
  const url = request.url;
  let response = await cache.match(url);
  if (!response) {
    response = await fetch(new Request(url,{credentials:'same-origin'}));
    if (!response.ok) return response;
    try {
      await cache.put(url,response.clone());
      const old=(await cache.keys(url,{ignoreSearch:true})).filter(entry=>entry.url!==url);
      await Promise.all(old.map(entry=>cache.delete(entry)));
    } catch { /* Streaming remains available when the cache is full. */ }
  }
  const range = request.headers.get('Range');
  if (!range) return response;
  const data = await response.arrayBuffer();
  const match = range.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || !match[1] && !match[2]) return new Response(null,{status:416,headers:{'Content-Range':`bytes */${data.byteLength}`}});
  const start = match[1] ? Number(match[1]) : Math.max(0,data.byteLength-Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]),data.byteLength-1) : data.byteLength-1;
  if (start>end || start>=data.byteLength) return new Response(null,{status:416,headers:{'Content-Range':`bytes */${data.byteLength}`}});
  return new Response(data.slice(start,end+1),{status:206,headers:{
    'Content-Type':response.headers.get('Content-Type') ?? 'audio/mp4', 'Content-Length':String(end-start+1),
    'Content-Range':`bytes ${start}-${end}/${data.byteLength}`, 'Accept-Ranges':'bytes',
  }});
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if (request.method!=='GET' || url.origin!==self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.includes('/assets/audio/') && url.pathname.endsWith('.m4a')) {event.respondWith(audioResponse(request));return;}
  if(request.mode==='navigate') {
    event.respondWith(fetch(request).catch(()=>caches.match(new URL('index.html',self.registration.scope).href)));
    return;
  }
  event.respondWith(caches.open(SHELL).then(cache=>cache.match(request)).then(cached=>cached??fetch(request)));
});
