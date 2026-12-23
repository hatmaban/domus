// Everything about hearing the player lives here. To swap in another speech service,
// keep these two functions: prepare() and listen(phrases).
const MODEL = new URL('../voice-test/model.tar.gz', import.meta.url).href;
const LIBRARY = new URL('../voice-test/vosk.js', import.meta.url).href;
let model = null, stream = null, sound = null, meter = null;

// Asks for the microphone and loads the speech model. Returns true if the game can listen.
export async function prepare(audioContext) {
  stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
  sound = audioContext;
  meter = sound.createAnalyser(); meter.fftSize = 1024;
  sound.createMediaStreamSource(stream).connect(meter);
  if (!globalThis.Vosk) await new Promise((done, fail) => {
    const s = document.createElement('script');
    s.src = LIBRARY; s.onload = done; s.onerror = () => fail(new Error('the speech library did not load')); document.head.append(s);
  });
  model = await Promise.race([
    Vosk.createModel(MODEL),
    new Promise((_, fail) => setTimeout(() => fail(new Error('the speech model took too long to load')), 180000))
  ]);
  return true;
}
export const canListen = () => !!model && !!stream?.active;

// Records until you stop talking, then returns the words heard, choosing only among the given phrases.
export async function listen(phrases, onState = () => {}) {
  const recorder = new MediaRecorder(stream), parts = [];
  recorder.ondataavailable = e => parts.push(e.data);
  const stopped = new Promise(done => { recorder.onstop = done; });
  recorder.start(); onState('listening');
  const level = new Float32Array(meter.fftSize), began = performance.now();
  let spoke = 0, last = 0;
  await new Promise(done => {
    const timer = setInterval(() => {
      meter.getFloatTimeDomainData(level);
      const loud = Math.sqrt(level.reduce((sum, v) => sum + v * v, 0) / level.length), now = performance.now();
      if (loud > 0.012) { last = now; spoke ||= now; }
      const over = now - began > 6000 || (spoke && now - last > 900) || (!spoke && now - began > 4500);
      if (over) { clearInterval(timer); done(); }
    }, 50);
  });
  recorder.stop(); await stopped; onState('thinking');
  if (!spoke) return '';
  const context = new OfflineAudioContext(1, 1, 16000);
  const audio = (await context.decodeAudioData(await new Blob(parts, { type: recorder.mimeType }).arrayBuffer())).getChannelData(0);
  return recognize(audio, phrases);
}

function recognize(audio, phrases) {
  return new Promise((done, fail) => {
    const plain = phrases.map(p => p.toLowerCase().replace(/[.,!?]/g, ''));
    const r = new model.KaldiRecognizer(16000, JSON.stringify([...plain, '[unk]'])), heard = [];
    let answers = 0;
    const limit = setTimeout(() => { r.remove(); fail(new Error('no answer')); }, 20000);
    // The recording gives one answer (a result or a partial one), then the final request gives another.
    r.on('partialresult', () => { answers++; });
    r.on('result', m => {
      if (m.result.text) heard.push(m.result.text);
      if (++answers >= 2) { clearTimeout(limit); r.remove(); done(heard.join(' ')); }
    });
    r.acceptWaveformFloat(audio, 16000);
    r.retrieveFinalResult();
  });
}
