// Backsound dibuat langsung di peramban (WebAudio), jadi tidak perlu berkas musik. Tiap halaman dan game punya lagu berbeda.
export type TrackId = "login" | "peta" | "tema" | "kalimat" | "kamus" | "kuis" | "cocok" | "huruf" | "balon" | "misi" | "dash";
type Tr = { root: number; sc: number[]; bpm: number; wave: OscillatorType; vol: number; seed: number };
const PENT = [0, 2, 4, 7, 9], MAJ = [0, 2, 4, 5, 7, 9, 11], MINP = [0, 3, 5, 7, 10], LYD = [0, 2, 4, 6, 7, 9, 11], MIX = [0, 2, 4, 5, 7, 9, 10];
const T: Record<TrackId, Tr> = {
  login: { root: 261.63, sc: PENT, bpm: 96, wave: "triangle", vol: 0.1, seed: 1 },
  peta: { root: 293.66, sc: MIX, bpm: 108, wave: "triangle", vol: 0.09, seed: 2 },
  tema: { root: 349.23, sc: LYD, bpm: 84, wave: "sine", vol: 0.11, seed: 3 },
  kalimat: { root: 220, sc: MINP, bpm: 72, wave: "sine", vol: 0.11, seed: 4 },
  kamus: { root: 392, sc: MAJ, bpm: 80, wave: "sine", vol: 0.1, seed: 5 },
  kuis: { root: 329.63, sc: MINP, bpm: 100, wave: "triangle", vol: 0.08, seed: 6 },
  cocok: { root: 261.63, sc: MAJ, bpm: 120, wave: "square", vol: 0.035, seed: 7 },
  huruf: { root: 233.08, sc: MAJ, bpm: 88, wave: "triangle", vol: 0.1, seed: 8 },
  balon: { root: 349.23, sc: PENT, bpm: 126, wave: "triangle", vol: 0.09, seed: 9 },
  misi: { root: 293.66, sc: MAJ, bpm: 112, wave: "sawtooth", vol: 0.03, seed: 10 },
  dash: { root: 246.94, sc: PENT, bpm: 70, wave: "sine", vol: 0.1, seed: 11 },
};
const mul = (a: number) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

let ctx: AudioContext | null = null, master: GainNode | null = null, timer = 0, cur: TrackId | null = null, on = false, muted = false, step = 0, deg = 0, rnd: () => number = Math.random;

function note(f: number, t: number, dur: number, wave: OscillatorType, vol: number) {
  if (!ctx || !master) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = wave; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function tick(tr: Tr) {
  if (!ctx) return;
  const t = ctx.currentTime, d = 60 / tr.bpm / 2;
  if (step % 8 === 0) note((tr.root / 2) * 2 ** (tr.sc[(Math.floor(step / 8) * 2) % tr.sc.length] / 12), t, d * 7, "sine", tr.vol * 1.2);
  if (step % 2 === 0 || rnd() > 0.55) {
    deg = Math.max(0, Math.min(tr.sc.length * 2 - 1, deg + [-2, -1, 1, 1, 2, 0][Math.floor(rnd() * 6)]));
    note(tr.root * (deg >= tr.sc.length ? 2 : 1) * 2 ** (tr.sc[deg % tr.sc.length] / 12), t, d * 1.8, tr.wave, tr.vol);
  }
  step++;
}
function apply() {
  if (!ctx || !master || !on) return;
  const t = ctx.currentTime;
  window.clearInterval(timer);
  master.gain.cancelScheduledValues(t);
  if (muted || !cur) { master.gain.setTargetAtTime(0, t, 0.15); return; }
  const tr = T[cur];
  step = 0; deg = 0; rnd = mul(tr.seed);
  master.gain.setValueAtTime(0.0001, t); master.gain.setTargetAtTime(0.6, t, 0.4);
  timer = window.setInterval(() => tick(tr), 60000 / tr.bpm / 2);
}
// Peramban baru mengizinkan suara setelah pengguna menyentuh layar.
export function unlock() {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    ctx = new C(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  }
  void ctx.resume(); on = true; apply();
}
export function setMuted(m: boolean) { muted = m; apply(); }
export function play(id: TrackId) { if (cur !== id) { cur = id; apply(); } }
