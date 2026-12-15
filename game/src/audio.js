// Tiny WebAudio synth for Twinlight Atelier: chime on find, thud on a wrong
// tap, arpeggio on a clear. No audio files; created lazily on first gesture.
let ctx = null, muted = false;
export function setMuted(v) { muted = v; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = .16) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
export const sfx = {
  find(streak = 0) { const base = 660 + Math.min(streak, 8) * 55; tone(base, 0, .22); tone(base * 1.5, .07, .3); },
  wrong() { tone(150, 0, .25, 'triangle', .2); tone(110, .05, .3, 'triangle', .16); },
  hint() { tone(1180, 0, .18); tone(1560, .1, .24); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * .11, .4)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * .16, .4, 'triangle')); },
  click() { tone(880, 0, .08, 'sine', .07); },
  tick() { tone(1320, 0, .06, 'sine', .06); },
};
