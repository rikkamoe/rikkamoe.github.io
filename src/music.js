export const VOLUME = 0.5
const BPM = 118
const STEP = 60 / BPM / 2 

const SONG = `
C  | E5 . G5 . C6 . G5 E5
G  | D5 . G5 . B5 . G5 .
Am | C5 . E5 . A5 . G5 E5
F  | F5 . A5 . G5 F5 E5 D5
C  | E5 . G5 . C6 . D6 .
G  | B5 . G5 . D5 . G5 .
F  | A5 . G5 F5 . E5 F5 .
G  | D5 . . B4 D5 . . .
Am | A5 . C6 . B5 A5 . E5
Em | G5 . . E5 B4 . . .
F  | A5 . C6 . A5 G5 . F5
C  | G5 . E5 . . . C5 D5
Dm | F5 . A5 . D6 . C6 A5
Am | C6 . A5 . E5 . . .
F  | F5 . G5 . A5 . C6 .
G  | B5 . D6 . B5 . G5 .`.trim().split('\n').map((l) => { const [c, m] = l.split('|'); return [c.trim(), m.trim().split(/\s+/)] })
const CHORDS = { C: [48, 52, 55], G: [43, 47, 50], Am: [45, 48, 52], F: [41, 45, 48], Em: [40, 43, 47], Dm: [50, 53, 57] }
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const midi = (n) => 12 * (Number(n[1]) + 1) + NOTE[n[0]]
export const STEPS = SONG.length * 8

function tone(ctx, out, type, note, at, len, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = 440 * 2 ** ((note - 69) / 12)
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(vol, at + 0.008)
  g.gain.exponentialRampToValueAtTime(0.001, at + len)
  o.connect(g).connect(out); o.start(at); o.stop(at + len + 0.02)
}
let noise
function hat(ctx, out, at, vol) {
  if (!noise) {
    noise = ctx.createBuffer(1, 1600, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / 320)
  }
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
  s.buffer = noise; f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = vol
  s.connect(f).connect(g).connect(out); s.start(at)
}

export function playStep(ctx, out, n, at) {
  const [name, mel] = SONG[Math.floor(n / 8) % SONG.length], i = n % 8, c = CHORDS[name]
  if (mel[i] !== '.') {
    let long = 1
    while (i + long < 8 && mel[i + long] === '.') long++
    tone(ctx, out, 'square', midi(mel[i]), at, STEP * Math.min(long, 3) * 0.95, 0.13)
  }
  tone(ctx, out, 'triangle', c[[0, 1, 2, 1][i % 4]] + 12, at, STEP * 0.8, 0.16)
  if (i % 4 === 0 || i === 6) tone(ctx, out, 'triangle', c[0] - (c[0] > 47 ? 12 : 0), at, STEP * 1.6, 0.42)
  if (i % 2) hat(ctx, out, at, 0.12)
}

export function playMusic(ctx) {
  const out = ctx.createGain(), soft = ctx.createBiquadFilter()
  soft.type = 'lowpass'; soft.frequency.value = 3600
  out.gain.setValueAtTime(0, ctx.currentTime); out.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 1.5)
  out.connect(soft).connect(ctx.destination)
  let n = 0, next = ctx.currentTime + 0.1
  const tick = () => {
    if (next < ctx.currentTime) next = ctx.currentTime + 0.05
    while (next < ctx.currentTime + 0.3) { playStep(ctx, out, n, next); n = (n + 1) % STEPS; next += STEP }
  }
  tick()
  const id = setInterval(tick, 80)
  return () => {
    clearInterval(id)
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0, ctx.currentTime, 0.08)
    setTimeout(() => out.disconnect(), 600)
  }
}
