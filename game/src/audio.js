// Synthesised WebAudio sounds — no audio files, no network.
let ctx = null;
let muted = false;
export function toggleMute() { muted = !muted; return muted; }
function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  } catch { /* audio is decoration; never break the game */ }
}
export const sfx = {
  cast: () => tone(520, 0.28, 'sine', 0.07, 180),
  splash: () => { tone(300, 0.16, 'triangle', 0.1, 90); tone(720, 0.1, 'sine', 0.05, 240, 0.03); },
  bite: () => { tone(1180, 0.09, 'square', 0.06); tone(1180, 0.09, 'square', 0.06, null, 0.13); },
  hook: () => tone(240, 0.2, 'sawtooth', 0.06, 620),
  reel: () => tone(880, 0.05, 'square', 0.025),
  snap: () => tone(900, 0.3, 'sawtooth', 0.1, 110),
  catch: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, null, i * 0.1)),
  buy: () => { tone(988, 0.12, 'triangle', 0.1); tone(1318, 0.18, 'triangle', 0.1, null, 0.09); },
  denied: () => tone(196, 0.2, 'square', 0.06),
};
