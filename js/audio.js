import { audioKey } from './audio-data.js';
import { audioVersion, slowKeys } from './audio-assets.js';

const media = new Audio();
media.preload = 'none';
media.preservesPitch = true;
let request = 0;

function audioMode(type) {
  try { if (navigator.audioSession) navigator.audioSession.type = type; } catch { /* Feature is optional. */ }
}

export function stopAudio() {
  request += 1;
  media.pause();
}

export async function playJapanese(ja, role, slow, audioOverride = true) {
  const token = ++request;
  const key = audioKey(ja,role);
  const base = new URL(`../assets/audio/${key}-`,import.meta.url);
  media.pause();
  audioMode(audioOverride ? 'playback' : 'ambient');
  if (token !== request) return;
  const prepared = slow && slowKeys.has(key);
  media.src = `${base.href}${prepared ? 's' : 'n'}.m4a?v=${audioVersion}`;
  media.playbackRate = slow && !prepared ? .8 : 1;
  try { await media.play(); }
  catch (error) {
    if (token !== request || error.name === 'AbortError') return;
    throw Error('Brakuje nagrania lub połączenia. Spróbuj ponownie po włączeniu sieci.');
  }
}

export function playRecording(url, audioOverride = true) {
  stopAudio();
  audioMode(audioOverride ? 'playback' : 'ambient');
  media.src = url;
  media.playbackRate = 1;
  return media.play();
}

export async function recordAudio({ onStop, onError, audioOverride = true }) {
  if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) throw Error('Przeglądarka nie udostępnia mikrofonu. Nadal możesz powtórzyć na głos.');
  stopAudio();
  audioMode('play-and-record');
  let stream;
  let recorder;
  let timeout;
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio:{ echoCancellation:true }});
    const type = ['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(item => MediaRecorder.isTypeSupported(item));
    recorder = new MediaRecorder(stream,type ? {mimeType:type} : {});
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    const release = () => {
      clearTimeout(timeout);
      stream.getTracks().forEach(track => track.stop());
      audioMode(audioOverride ? 'playback' : 'ambient');
    };
    recorder.onerror = () => { release(); onError?.('Nagrywanie zostało przerwane.'); };
    recorder.onstop = () => { release(); onStop?.(new Blob(chunks,{type:recorder.mimeType})); };
    recorder.start();
    const stop = () => { if (recorder.state !== 'inactive') recorder.stop(); };
    timeout = setTimeout(stop,18_000);
    return { stop };
  } catch (error) {
    stream?.getTracks().forEach(track => track.stop());
    audioMode(audioOverride ? 'playback' : 'ambient');
    throw Error(error.name === 'NotAllowedError' ? 'Mikrofon jest niedostępny lub odmówiono pozwolenia. Powtórz zdanie na głos.' : 'Nie udało się uruchomić mikrofonu.');
  }
}
