import type { CSSProperties } from "react";

// Latar utama: jaring warna pastel yang mengalir, pola bintang Islami, balon udara, awan, burung, lampion, dan bukit berlapis.
const blobs = [
  { c: "#ffd6c2", x: -8, y: -12, s: 560, d: 34 }, { c: "#e3d5ff", x: 58, y: -8, s: 600, d: 42 }, { c: "#c9f3e4", x: -10, y: 52, s: 560, d: 38 },
  { c: "#cfe9ff", x: 60, y: 48, s: 620, d: 46 }, { c: "#ffd3e6", x: 28, y: 24, s: 460, d: 30 },
];
const STAR = "M56 32 L43.1 36.6 L49 49 L36.6 43.1 L32 56 L27.4 43.1 L15 49 L20.9 36.6 L8 32 L20.9 27.4 L15 15 L27.4 20.9 L32 8 L36.6 20.9 L49 15 L43.1 27.4Z";
const shapes = [
  { k: "star", c: "#e7a58a", x: 6, y: 20, s: 46, d: 16 }, { k: "moon", c: "#f3cf8a", x: 90, y: 14, s: 54, d: 20 }, { k: "arch", c: "#8fa182", x: 92, y: 46, s: 50, d: 18 },
  { k: "star", c: "#8fa182", x: 80, y: 70, s: 38, d: 14 }, { k: "moon", c: "#e7a58a", x: 12, y: 58, s: 40, d: 22 }, { k: "arch", c: "#e7a58a", x: 4, y: 84, s: 46, d: 17 }, { k: "star", c: "#f3cf8a", x: 48, y: 8, s: 30, d: 13 },
];
const air = [{ x: 14, a: "#ff8fa3", b: "#ffd6e8", d: 70, o: 0 }, { x: 74, a: "#7fd8ff", b: "#d6f1ff", d: 92, o: 30 }, { x: 46, a: "#ffb36b", b: "#ffe2c2", d: 80, o: 55 }];
const clouds = [{ y: 6, s: 150, d: 95, o: 0 }, { y: 22, s: 110, d: 120, o: 40 }, { y: 12, s: 180, d: 150, o: 80 }, { y: 36, s: 100, d: 110, o: 20 }];
const cols = ["#ffffff", "#ffd23f", "#ff8fc0", "#7fd8ff"];
const sp = Array.from({ length: 16 }, (_, i) => ({ x: ((i * 53) % 97) + 1, y: ((i * 37) % 78) + 3, d: 2 + (i % 5) * 0.7, c: cols[i % 4], s: 14 + (i % 3) * 6 }));

export default function Bg() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b, i) => <span key={i} className="blob" style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s, background: b.c, "--d": `${b.d}s` } as CSSProperties} />)}
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]">
        <defs><pattern id="star8" width="64" height="64" patternUnits="userSpaceOnUse"><path d={STAR} fill="#7a4fb8" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#star8)" />
      </svg>
      {clouds.map((c, i) => (
        <span key={i} className="cloud absolute opacity-80" style={{ top: `${c.y}%`, left: 0, animationDuration: `${c.d}s`, animationDelay: `-${c.o}s` }}>
          <svg viewBox="0 0 120 60" width={c.s}><g fill="#fff"><circle cx="34" cy="38" r="20" /><circle cx="58" cy="28" r="26" /><circle cx="86" cy="38" r="20" /><rect x="26" y="38" width="70" height="20" rx="10" /></g></svg>
        </span>
      ))}
      {shapes.map((o, i) => (
        <span key={i} className="float absolute opacity-80" style={{ left: `${o.x}%`, top: `${o.y}%`, "--d": `${o.d}s` } as CSSProperties}>
          <svg viewBox="0 0 64 64" width={o.s} height={o.s}>
            {o.k === "star" && <path d={STAR} fill={o.c} />}
            {o.k === "moon" && <path d="M40 6 A26 26 0 1 0 58 44 A21 21 0 1 1 40 6Z" fill={o.c} />}
            {o.k === "arch" && <g fill="none" stroke={o.c} strokeWidth="6" strokeLinecap="round"><path d="M12 58V30A20 20 0 0 1 52 30V58" /><path d="M26 58V32A6 6 0 0 1 38 32V58" strokeWidth="4" /></g>}
          </svg>
        </span>
      ))}
      {air.map((a, i) => (
        <span key={i} className="rise absolute" style={{ left: `${a.x}%`, bottom: "-18vh", animationDuration: `${a.d}s`, animationDelay: `-${a.o}s` }}>
          <svg viewBox="0 0 80 110" width={64}>
            <path d="M40 4C8 4 4 44 24 66H56C76 44 72 4 40 4Z" fill={a.a} /><path d="M40 4C24 10 22 50 30 66H50C58 50 56 10 40 4Z" fill={a.b} />
            <path d="M30 80L24 66M50 80L56 66" stroke="#8d5524" strokeWidth="2" /><rect x="30" y="80" width="20" height="13" rx="3" fill="#c68642" />
          </svg>
        </span>
      ))}
      {[{ y: 14, d: 50, o: 0 }, { y: 30, d: 64, o: 25 }, { y: 8, d: 78, o: 45 }].map((b, i) => (
        <span key={i} className="fly absolute" style={{ top: `${b.y}%`, left: 0, animationDuration: `${b.d}s`, animationDelay: `-${b.o}s` }}>
          <svg viewBox="0 0 40 20" width={28}><path d="M2 12Q10 0 20 11Q30 0 38 12" fill="none" stroke="#5a3e36" strokeWidth="2.6" strokeLinecap="round" /></svg>
        </span>
      ))}
      {[[5, "#ffd23f"], [91, "#ff8fa3"]].map(([x, c]) => (
        <svg key={String(x)} viewBox="0 0 40 120" className="sway absolute top-0 h-28" style={{ left: `${x}%` }}>
          <line x1="20" y1="0" x2="20" y2="38" stroke="#c9a27a" strokeWidth="2" /><rect x="14" y="34" width="12" height="6" fill="#b8860b" />
          <rect x="6" y="40" width="28" height="40" rx="12" fill={String(c)} /><circle cx="20" cy="60" r="7" fill="#fff" opacity=".7" /><path d="M20 80V96M14 96H26" stroke="#b8860b" strokeWidth="3" />
        </svg>
      ))}
      {sp.map((o, i) => <span key={i} className="twinkle absolute font-extrabold" style={{ left: `${o.x}%`, top: `${o.y}%`, color: o.c, fontSize: o.s, "--d": `${o.d}s` } as CSSProperties}>✦</span>)}
      <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute bottom-0 h-44 w-full">
        <path className="drift" d="M-100 120 Q150 40 400 110 T900 100 T1300 110 V220 H-100Z" fill="#d6e5cb" opacity=".9" />
        <path d="M0 150 Q200 90 450 145 T950 135 T1200 140 V220 H0Z" fill="#f6d3bd" opacity=".95" />
        <path className="drift" style={{ animationDuration: "14s" }} d="M-100 185 Q200 135 500 180 T1000 175 T1300 180 V220 H-100Z" fill="#bcd0aa" />
      </svg>
    </div>
  );
}
