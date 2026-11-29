import type { ReactNode } from "react";
import { BGS, HAIRC, OUTC, SKINS, type Look } from "@/lib/data";

const ink = "#2b2350";
const VB = { head: [14, 10, 92, 92], bust: [8, 10, 104, 104], full: [0, 0, 120, 170] } as const;
export type View = keyof typeof VB;

const fr = "M26 62 Q22 24 60 22 Q98 24 94 62 Q86 42 60 44 Q34 42 26 62Z";
const FRONT: Record<number, string> = {
  0: "M26 62 Q22 22 60 20 Q98 22 94 62 Q88 40 60 38 Q32 40 26 62Z",
  1: "M26 60 L24 30 L38 38 L44 16 L54 34 L62 12 L70 34 L82 16 L84 38 L96 30 L94 60 Q60 36 26 60Z",
  2: "M26 62 Q20 22 60 18 Q100 22 94 60 Q92 38 58 40 Q36 42 26 62Z",
  3: "M28 58 Q28 28 60 26 Q92 28 92 58 Q80 44 60 44 Q40 44 28 58Z",
  4: "M28 52 Q60 30 92 52 Q60 44 28 52Z",
  5: fr, 6: fr, 9: fr, 10: fr,
  7: "M26 62 Q22 24 60 22 Q98 24 94 62 Q80 40 60 48 Q40 40 26 62Z",
  8: "M27 60 Q27 26 60 24 Q93 26 93 60 L93 46 Q60 38 27 46Z",
};
// Hijab: bentuk luar; lubang wajah (HOLE) memotong sehingga dahi dan sisi kepala tertutup rapi.
const HOLE = "M31 64 Q31 38 60 36 Q89 38 89 64 Q89 94 60 97 Q31 94 31 64Z";
const HIJAB = [
  "",
  "M20 70 Q16 18 60 14 Q104 18 100 70 Q104 118 60 126 Q16 118 20 70Z ",
  "M20 70 Q16 18 60 14 Q104 18 100 70 L106 122 L60 134 L14 122Z ",
  "M20 70 Q16 18 60 14 Q104 18 100 70 Q104 108 60 112 Q16 108 20 70Z ",
  "M18 70 Q14 16 60 12 Q106 16 102 70 L112 140 L8 140Z ",
];
const sp = (cx: number, cy: number, R: number, r: number) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i % 2 ? r : R; return `${cx + k * Math.cos(a)},${cy + k * Math.sin(a)}`; }).join(" ");

// Karakter kartun seluruh badan (kepala besar). view: head = wajah, bust = setengah badan, full = seluruh badan.
export default function Avatar({ look: l, size = 80, view = "bust" }: { look: Look; size?: number; view?: View }) {
  const sk = SKINS[l.skin], hc = HAIRC[l.hc], oc = OUTC[l.oc], o = l.outfit, h = l.hair, hj = l.hijab, girl = l.sex === 1;
  const bi = l.bg ?? 0, bg = BGS[bi] ?? BGS[0];
  const shade = "rgba(120,60,20,.14)";
  const [vx, vy, vw, vh] = VB[view];

  const eye = (x: number, rx = 6, ry = 7.5) => <g><ellipse cx={x} cy={67} rx={rx} ry={ry} fill={ink} /><ellipse cx={x} cy={69} rx={rx - 2} ry={ry - 3} fill="#5a4bd6" opacity=".5" /><circle cx={x - rx * 0.35} cy={67 - ry * 0.4} r={rx * 0.42} fill="#fff" /><circle cx={x + rx * 0.3} cy={67 + ry * 0.35} r={rx * 0.2} fill="#fff" /></g>;
  const lash = girl ? <path d="M41 62 l-4 -3 M79 62 l4 -3" stroke={ink} strokeWidth="2.2" strokeLinecap="round" /> : null;
  const smile = (d: string) => <path d={d} stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />;
  const moods = [
    <>{eye(47)}{eye(73)}{lash}{smile("M52 82 Q60 90 68 82")}</>,
    <>{eye(47, 7.2, 8.6)}{eye(73, 7.2, 8.6)}{lash}<path d="M50 80 Q60 99 70 80Z" fill="#c0392b" /><path d="M54 90 Q60 96 66 90 Q60 92 54 90Z" fill="#ff8fa3" /></>,
    <><rect x="35" y="59" width="24" height="15" rx="6" fill={ink} /><rect x="61" y="59" width="24" height="15" rx="6" fill={ink} /><path d="M38 62 h8" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />{smile("M52 85 Q62 89 70 80")}</>,
    <>{eye(47)}<path d="M67 67 h12" stroke={ink} strokeWidth="3" strokeLinecap="round" />{lash}{smile("M52 81 Q60 89 68 81")}<path d="M57 85 Q60 96 64 85Z" fill="#ff5fa2" /></>,
  ];

  const back: Record<number, ReactNode> = {
    4: <>{[[36, 38], [48, 28], [62, 26], [76, 30], [86, 42], [30, 54], [90, 56]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="12" fill={hc} />)}</>,
    5: <path d="M24 64 Q20 20 60 18 Q100 20 96 64 L102 120 Q60 132 18 120Z" fill={hc} />,
    6: <><path d="M88 44 Q118 42 110 84 Q106 102 96 106 Q102 72 84 58Z" fill={hc} /><circle cx="88" cy="46" r="5" fill="#ff5fa2" /></>,
    7: <>{[92, 102, 112, 122].map((y) => <g key={y}><circle cx="22" cy={y} r="6.5" fill={hc} /><circle cx="98" cy={y} r="6.5" fill={hc} /></g>)}<circle cx="22" cy="128" r="4" fill="#ff5fa2" /><circle cx="98" cy="128" r="4" fill="#ff5fa2" /></>,
    8: <path d="M22 62 Q18 20 60 18 Q102 20 98 62 L98 96 Q86 100 84 82 L36 82 Q34 100 22 96Z" fill={hc} />,
    9: <><circle cx="60" cy="20" r="13" fill={hc} /><rect x="50" y="30" width="20" height="4" rx="2" fill="#ff5fa2" /></>,
    10: <><path d="M24 64 Q20 20 60 18 Q100 20 96 64 L100 112 L20 112Z" fill={hc} />{[78, 94, 110].map((y) => <g key={y}><circle cx="20" cy={y} r="10" fill={hc} /><circle cx="100" cy={y} r="10" fill={hc} /></g>)}</>,
  };

  // Pakaian: t = atasan, b = jenis bawahan, bc = warna bawahan, sl = lengan panjang, sh = sepatu
  const c = [
    { t: oc, b: "shorts", bc: "#35507a", sl: 0, sh: "#ffffff" },
    { t: oc, b: "pants", bc: "#4a4a5a", sl: 1, sh: "#ffffff" },
    { t: oc, b: "shorts", bc: "#ffffff", sl: 0, sh: ink },
    { t: "#f6f2e8", b: "pants", bc: "#3b3b4f", sl: 1, sh: ink },
    { t: oc, b: "long", bc: oc, sl: 1, sh: ink },
    { t: oc, b: "skirt", bc: oc, sl: 0, sh: "#ffffff" },
    { t: "#ffffff", b: girl ? "skirt" : "shorts", bc: "#c0392b", sl: 0, sh: ink },
    { t: oc, b: "pants", bc: "#3b3b4f", sl: 1, sh: "#ffffff", slc: "#ffffff" },
    { t: oc, b: "shorts", bc: ink, sl: 0, sh: "#ff6b6b" },
    { t: "#ffffff", b: "pants", bc: "#ffffff", sl: 1, sh: "#9aa5b1" },
  ][o] as { t: string; b: string; bc: string; sl: number; sh: string; slc?: string };

  const legs = c.b === "pants" ? <><rect x="46" y="120" width="12" height="32" rx="5" fill={c.bc} /><rect x="62" y="120" width="12" height="32" rx="5" fill={c.bc} /></>
    : c.b === "shorts" ? <><rect x="47" y="130" width="10" height="22" rx="4" fill={sk} /><rect x="63" y="130" width="10" height="22" rx="4" fill={sk} /><rect x="44" y="118" width="32" height="18" rx="6" fill={c.bc} /><path d="M60 120 V136" stroke="#0002" strokeWidth="1.5" /></>
    : c.b === "skirt" ? <><rect x="47" y="136" width="10" height="16" rx="4" fill={sk} /><rect x="63" y="136" width="10" height="16" rx="4" fill={sk} /><path d="M44 118 H76 L86 142 H34Z" fill={c.bc} /><path d="M34 142 H86" stroke="#0002" strokeWidth="2" /></>
    : <path d="M44 104 H76 L90 152 H30Z" fill={c.bc} />;
  const arm = (x: number, rot: number) => c.sl
    ? <rect x={x} y="102" width="11" height="26" rx="5.5" fill={c.slc ?? c.t} transform={`rotate(${rot} ${x + 5} 104)`} />
    : <g transform={`rotate(${rot} ${x + 5} 104)`}><rect x={x + 1} y="102" width="9" height="22" rx="4.5" fill={sk} /><rect x={x} y="101" width="11" height="11" rx="5" fill={c.t} /></g>;
  const detail: ReactNode[] = [
    null,
    <><path d="M60 104 Q60 100 60 104" /><path d="M56 108 v10 M64 108 v10" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></>,
    <><rect x="44" y="108" width="32" height="4" fill="#fff" /><text x="60" y="123" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">10</text></>,
    <><path d="M60 102 V126" stroke="#d6cdb8" strokeWidth="2" />{[108, 115, 122].map((y) => <circle key={y} cx="60" cy={y} r="1.4" fill="#b8a98a" />)}<rect x="54" y="98" width="12" height="5" rx="2" fill="#f6f2e8" stroke="#d6cdb8" /></>,
    <><rect x="44" y="118" width="32" height="4" fill="#ffd23f" /><path d="M32 146 H88" stroke="#ffd23f" strokeWidth="3" /></>,
    <path d="M60 121 L52 116 L52 126Z M60 121 L68 116 L68 126Z" fill="#fff" />,
    <><path d="M50 100 L60 112 L70 100Z" fill="#e5e7eb" />{girl ? <path d="M60 112 L53 108 L53 116Z M60 112 L67 108 L67 116Z" fill={oc} /> : <path d="M58 111 H62 L63 124 L60 127 L57 124Z" fill={oc} />}</>,
    <><path d="M60 102 V126" stroke="#fff" strokeWidth="2.5" /><rect x="44" y="122" width="32" height="4" fill="#fff" /><path d="M50 100 Q60 108 70 100" stroke="#fff" strokeWidth="4" fill="none" /></>,
    <><circle cx="60" cy="112" r="6" fill="#ffd23f" /><rect x="44" y="120" width="32" height="4" fill="#ffd23f" /></>,
    <><ellipse cx="60" cy="101" rx="14" ry="4" fill="none" stroke="#9aa5b1" strokeWidth="3.5" /><circle cx="50" cy="113" r="4" fill="#ff6b6b" /><circle cx="70" cy="113" r="4" fill="#5aa0ff" /><rect x="44" y="120" width="32" height="4" fill="#9aa5b1" /></>,
  ];

  const accs: ReactNode[] = [
    <g fill="rgba(255,255,255,.25)" stroke={ink} strokeWidth="2.6"><circle cx="47" cy="67" r="10" /><circle cx="73" cy="67" r="10" /><path d="M57 66 h6" /></g>,
    <><rect x="35" y="59" width="24" height="15" rx="6" fill={ink} /><rect x="61" y="59" width="24" height="15" rx="6" fill={ink} /><path d="M59 65h2" stroke={ink} strokeWidth="2" /><path d="M38 62 h8" stroke="#fff" strokeOpacity=".5" strokeWidth="2" /></>,
    <><path d="M26 48 Q60 4 94 48Z" fill="#ff6b6b" /><ellipse cx="60" cy="48" rx="40" ry="6" fill="#d94a4a" /></>,
    <><path d="M26 50 Q26 8 60 8 Q94 8 94 50Z" fill="#ffb830" /><rect x="25" y="42" width="70" height="12" rx="6" fill="#ff8a00" /><circle cx="60" cy="8" r="6" fill="#fff" /></>,
    <><path d="M32 42 L34 16 Q60 8 86 16 L88 42Z" fill="#1f1f1f" /><rect x="32" y="38" width="56" height="5" fill="#c98700" /></>,
    <><path d="M26 66 Q26 14 60 14 Q94 14 94 66" stroke={ink} strokeWidth="6" fill="none" /><rect x="19" y="56" width="13" height="24" rx="6" fill="#ff5fa2" /><rect x="88" y="56" width="13" height="24" rx="6" fill="#ff5fa2" /></>,
    <path d="M28 52 Q60 12 92 52" stroke="#ff5fa2" strokeWidth="7" fill="none" />,
    <><path d="M86 36 L70 26 L70 46Z M86 36 L102 26 L102 46Z" fill="#ff5fa2" /><circle cx="86" cy="36" r="5" fill="#ff8fc0" /></>,
    <polygon points={sp(86, 42, 12, 5)} fill="#ffd23f" stroke="#c98700" strokeWidth="1.2" strokeLinejoin="round" />,
    <><path d="M42 98 Q60 112 78 98 L80 108 Q60 122 40 108Z" fill="#ff6b6b" /><path d="M70 110 L74 132 L84 130 L80 108Z" fill="#ff6b6b" /></>,
    <path d="M38 30 L42 8 L52 20 L60 4 L68 20 L78 8 L82 30Z" fill="#ffd23f" stroke="#c98700" strokeWidth="2" />,
    <><path d="M28 44 L32 10 L54 30Z M92 44 L88 10 L66 30Z" fill="#ff8fc0" /><path d="M34 36 L36 20 L47 31Z M86 36 L84 20 L73 31Z" fill="#ffd6e8" /><path d="M26 48 Q60 10 94 48" stroke="#ff8fc0" strokeWidth="6" fill="none" /></>,
    <>{[[32, 44, "#ff8fc0"], [40, 30, "#ffd23f"], [52, 24, "#ffffff"], [68, 24, "#ff8fc0"], [80, 30, "#ffd23f"], [88, 44, "#ffffff"]].map(([x, y, col]) => <g key={String(x)}><circle cx={x} cy={y} r="7" fill={String(col)} /><circle cx={x} cy={y} r="2.5" fill="#ff9f1c" /></g>)}</>,
    <><polygon points={sp(47, 67, 13, 6)} fill="#ff5fa2" stroke={ink} strokeWidth="2" strokeLinejoin="round" /><polygon points={sp(73, 67, 13, 6)} fill="#ff5fa2" stroke={ink} strokeWidth="2" strokeLinejoin="round" /><path d="M58 66 h4" stroke={ink} strokeWidth="2" /></>,
  ];

  return (
    <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} width={size} height={(size * vh) / vw} role="img" aria-label="Profil karakter" className="inline-block overflow-visible">
      <defs><radialGradient id={`mwbg${bi}`} cx=".5" cy=".4" r=".7"><stop offset="0" stopColor={bg[0]} /><stop offset="1" stopColor={bg[1]} /></radialGradient></defs>
      <circle cx="60" cy="88" r="60" fill={`url(#mwbg${bi})`} />
      <ellipse cx="60" cy="158" rx="28" ry="5" fill="#000" opacity=".12" />
      {o === 8 && <path d="M40 102 L28 152 L92 152 L80 102Z" fill="#ff5fa2" />}
      {!hj && back[h]}
      {legs}
      <ellipse cx="52" cy="153" rx="9" ry="5" fill={c.sh} /><ellipse cx="68" cy="153" rx="9" ry="5" fill={c.sh} />
      <rect x="54" y="92" width="12" height="14" fill={sk} />
      <rect x="44" y="100" width="32" height="26" rx="9" fill={c.t} />
      <path d="M44 100 Q44 126 60 126 L60 100Z" fill="#fff" opacity=".1" />
      {o === 1 && <path d="M44 100 Q60 114 76 100 Q74 90 60 90 Q46 90 44 100Z" fill={c.t} />}
      {detail[o]}
      {arm(33, 8)}{arm(76, -8)}
      <circle cx="36" cy="129" r="5" fill={sk} /><circle cx="84" cy="129" r="5" fill={sk} />
      <ellipse cx="26" cy="64" rx="5" ry="7" fill={sk} /><ellipse cx="94" cy="64" rx="5" ry="7" fill={sk} />
      {l.face === 0 ? <circle cx="60" cy="62" r="34" fill={sk} /> : l.face === 1 ? <ellipse cx="60" cy="63" rx="30" ry="35" fill={sk} /> : <rect x="27" y="29" width="66" height="66" rx="24" fill={sk} />}
      <ellipse cx="60" cy="93" rx="20" ry="4" fill={shade} />
      {hj > 0
        ? <><path fillRule="evenodd" d={HIJAB[hj] + HOLE} fill={hc} /><path d={HOLE} fill="none" stroke="#0002" strokeWidth="2.5" /><path d="M40 20 Q60 12 80 20" stroke="#fff" strokeOpacity=".3" strokeWidth="4" fill="none" strokeLinecap="round" /></>
        : <><path d={FRONT[h]} fill={hc} /><path d="M38 30 Q60 20 82 30" stroke="#fff" strokeOpacity=".35" strokeWidth="4" fill="none" strokeLinecap="round" /></>}
      <path d="M40 54 Q47 50 54 54 M66 54 Q73 50 80 54" stroke={ink} strokeOpacity=".55" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M60 73 q-2 3.5 2 3.5" stroke="rgba(140,70,30,.5)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="38" cy="77" rx="6" ry="3.5" fill="#ff8fa3" opacity=".55" /><ellipse cx="82" cy="77" rx="6" ry="3.5" fill="#ff8fa3" opacity=".55" />
      {moods[l.mood]}
      {l.acc.map((a) => <g key={a}>{accs[a]}</g>)}
    </svg>
  );
}
