// Backsound dibuat di peramban (WebAudio): ketukan drum, bass, akor, dan melodi. Tiap halaman, slide, dan game punya lagu berbeda.
export type TrackId = "login1" | "login2" | "login3" | "login4" | "peta" | "tema" | "kalimat" | "kamus" | "kuis" | "cocok" | "huruf" | "balon" | "misi" | "dash";
type Tr = { bpm: number; root: number; mode: number[]; prog: number[]; k: string; s: string; h: string; bass: string; comp: string; ma: string; mb: string; lead: OscillatorType; bw?: OscillatorType; cw?: OscillatorType; swing?: number };
const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], MIX = [0, 2, 4, 5, 7, 9, 10];
const K4 = "x...x...x...x...", K2 = "x.......x.......", S2 = "....x.......x...", H8 = "x.x.x.x.x.x.x.x.", H16 = "xxxxxxxxxxxxxxxx", N = "................";
// ma/mb = melodi 16 langkah (angka = tangga nada di atas akor, titik = diam), bergantian tiap birama.
const T: Record<TrackId, Tr> = {
  login1: { bpm: 124, root: 261.63, mode: MAJ, prog: [0, 4, 5, 3], k: K4, s: S2, h: H8, bass: "x..x..x.x..x..x.", comp: "..x...x...x...x.", ma: "4.5.7.5.9.7.5.4.", mb: "7.9.7.5.4.5.7.9.", lead: "triangle" },
  login2: { bpm: 108, root: 196, mode: MAJ, prog: [0, 3, 0, 4], k: K2, s: S2, h: H8, bass: "x.....x.x.....x.", comp: "x..x..x.x..x..x.", ma: "2.4.2.0.2.4.7...", mb: "4.7.4.2.0.2.4...", lead: "sine" },
  login3: { bpm: 112, root: 220, mode: MIN, prog: [0, 5, 3, 4], k: "x..x..x...x..x..", s: "....x.......x..x", h: H16, bass: "x.x..x.xx.x..x.x", comp: "..x..x..x..x..x.", ma: "0.2.4.7.4.2.0.4.", mb: "7.4.7.9.7.4.2.0.", lead: "sawtooth", swing: 0.2 },
  login4: { bpm: 132, root: 293.66, mode: MAJ, prog: [0, 3, 4, 4], k: K4, s: "....x.......x.xx", h: H16, bass: H8, comp: H8, ma: "4.4.7.7.9.9.7.4.", mb: "9.9.7.7.4.4.2.0.", lead: "sawtooth" },
  peta: { bpm: 128, root: 329.63, mode: MIX, prog: [0, 6, 3, 4], k: K4, s: S2, h: H8, bass: "x.x.x.xxx.x.x.xx", comp: "..x...x..x..x...", ma: "0.2.4.7.9.7.4.2.", mb: "9.7.9.b.9.7.4.7.", lead: "triangle" },
  tema: { bpm: 112, root: 174.61, mode: MAJ, prog: [0, 3, 0, 4], k: K2, s: S2, h: H8, bass: K4, comp: ".x..x..x.x..x..x", ma: "4.7.9.7.4.7.9.b.", mb: "9.7.4.2.4.7.9.7.", lead: "sine" },
  kalimat: { bpm: 90, root: 220, mode: MIN, prog: [0, 5, 3, 4], k: K2, s: N, h: "..x...x...x...x.", bass: K2, comp: "x...............", ma: "7...4...2...4...", mb: "9...7...4...2...", lead: "sine" },
  kamus: { bpm: 100, root: 261.63, mode: MAJ, prog: [0, 5, 3, 4], k: "x..x..x...x..x..", s: S2, h: H8, bass: "x..x..x.x..x..x.", comp: "..x..x..x..x..x.", ma: "4.2.4.7.4.2.0.2.", mb: "2.4.7.9.7.4.2.0.", lead: "triangle" },
  kuis: { bpm: 136, root: 164.81, mode: MIN, prog: [0, 0, 5, 4], k: K4, s: "....x.......x.x.", h: H16, bass: H8, comp: H8, ma: "0.0.2.0.4.2.0.4.", mb: "7.7.9.7.b.9.7.4.", lead: "square" },
  cocok: { bpm: 140, root: 261.63, mode: MAJ, prog: [0, 4, 5, 3], k: K4, s: S2, h: H8, bass: H8, comp: N, ma: "4.7.9.7.4.7.b.9.", mb: "9.b.9.7.4.2.4.7.", lead: "square" },
  huruf: { bpm: 104, root: 233.08, mode: MAJ, prog: [0, 3, 0, 4], k: K2, s: S2, h: "x...x...x...x...", bass: "x.....x.x.....x.", comp: "..x...x...x...x.", ma: "0.2.4.2.0.2.4.7.", mb: "4.7.4.2.0.4.2.0.", lead: "triangle" },
  balon: { bpm: 152, root: 174.61, mode: MAJ, prog: [0, 3, 0, 4], k: K4, s: S2, h: H8, bass: K2, comp: "....x.......x...", ma: "4.5.4.2.4.7.4.2.", mb: "7.9.7.4.7.9.b.9.", lead: "triangle" },
  misi: { bpm: 120, root: 293.66, mode: MAJ, prog: [0, 4, 5, 3], k: "x..x..x...x..x..", s: S2, h: H16, bass: H8, comp: "x.....x.x.....x.", ma: "4...7...9...7...", mb: "9...b...9...7...", lead: "sawtooth" },
  dash: { bpm: 84, root: 220, mode: MIN, prog: [0, 5, 3, 4], k: "x.....x...x.....", s: S2, h: "..x...x...x...x.", bass: "x.....x.x.......", comp: "x.......x.......", ma: "4...2...0...2...", mb: "7...4...2...0...", lead: "sine", swing: 0.3 },
};
const LV: Record<string, number> = { sine: 0.2, triangle: 0.17, square: 0.05, sawtooth: 0.05 };
const CV: Record<string, number> = { sine: 0.1, triangle: 0.09, square: 0.035, sawtooth: 0.04 };
const hz = (root: number, mode: number[], d: number) => root * 2 ** ((mode[((d % mode.length) + mode.length) % mode.length] + 12 * Math.floor(d / mode.length)) / 12);

let ctx: AudioContext | null = null, master: GainNode | null = null, nb: AudioBuffer | null = null;
let timer = 0, cur: TrackId | null = null, on = false, muted = false, step = 0, nextT = 0;

function note(f: number, t: number, dur: number, wave: OscillatorType, vol: number) {
  if (!ctx || !master) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = wave; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function hit(t: number, dur: number, type: BiquadFilterType, f: number, vol: number) {
  if (!ctx || !master || !nb) return;
  const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = nb; fl.type = type; fl.frequency.value = f;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random() * 0.5, dur + 0.02);
}
function kick(t: number) {
  if (!ctx || !master) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.32);
}
function playStep(tr: Tr, st: number, t: number, sd: number) {
  const pos = st % 16, bar = Math.floor(st / 16), cr = tr.prog[bar % tr.prog.length];
  if (tr.k[pos] === "x") kick(t);
  if (tr.s[pos] === "x") { hit(t, 0.14, "bandpass", 1900, 0.55); note(190, t, 0.08, "triangle", 0.25); }
  if (tr.h[pos] === "x") hit(t, 0.035, "highpass", 7000, 0.16);
  if (tr.bass[pos] === "x") note(hz(tr.root / 2, tr.mode, cr), t, sd * 1.8, tr.bw ?? "triangle", 0.5);
  if (tr.comp[pos] === "x") [0, 2, 4].forEach((d) => note(hz(tr.root, tr.mode, cr + d), t, sd * 1.4, tr.cw ?? "triangle", CV[tr.cw ?? "triangle"]));
  const c = (bar % 2 ? tr.mb : tr.ma)[pos];
  if (c !== ".") note(hz(tr.root * 2, tr.mode, cr + parseInt(c, 16)), t, sd * 2.2, tr.lead, LV[tr.lead]);
}
function sched() {
  if (!ctx || !cur) return;
  const tr = T[cur], sd = 60 / tr.bpm / 4;
  while (nextT < ctx.currentTime + 0.15) {
    playStep(tr, step, nextT + (step % 2 ? (tr.swing ?? 0) * sd : 0), sd);
    nextT += sd; step++;
  }
}
function apply(stinger: boolean) {
  if (!ctx || !master || !on) return;
  const t = ctx.currentTime;
  window.clearInterval(timer);
  master.gain.cancelScheduledValues(t);
  if (muted || !cur) { master.gain.setTargetAtTime(0, t, 0.1); return; }
  master.gain.setValueAtTime(0.0001, t); master.gain.setTargetAtTime(0.55, t, 0.15);
  if (stinger) [523, 659, 784, 1047].forEach((f, i) => note(f, t + i * 0.07, 0.25, "triangle", 0.2)); // tanda pergantian lagu
  step = 0; nextT = t + (stinger ? 0.35 : 0.05);
  timer = window.setInterval(sched, 30);
}
// Peramban baru mengizinkan suara setelah pengguna menyentuh layar.
export function unlock() {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    ctx = new C();
    master = ctx.createGain(); master.gain.value = 0;
    const cp = ctx.createDynamicsCompressor(); master.connect(cp); cp.connect(ctx.destination);
    nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  void ctx.resume(); on = true; apply(false);
}
export function setMuted(m: boolean) { muted = m; apply(false); }
export function play(id: TrackId) { if (cur !== id) { const first = cur === null; cur = id; apply(!first); } }
