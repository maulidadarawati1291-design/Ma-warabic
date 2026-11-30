"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { GAMES, themes } from "@/lib/data";
import { finished, getProfil, idOf, loadProg, points, pullMerge, type Profil, type Prog } from "@/lib/util";
import { Illus } from "./Illus";
import Avatar from "./Avatar";

// Peta bergaya harta karun: jalur berkelok melewati 9 pulau, dari bendera Mulai sampai Harta Karun.
const W = 360, H = 1680;
const XS = [110, 250, 100, 255, 112, 248, 104, 252, 120];
const nodes = themes.map((_, i) => ({ x: XS[i], y: 230 + i * 155 }));
const START = { x: 80, y: 80 }, END = { x: 180, y: 1590 };
const route = [START, ...nodes, END];
const seg = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x} ${a.y} C${a.x} ${a.y + 80} ${b.x} ${b.y - 80} ${b.x} ${b.y}`;
const pct = (x: number, y: number): CSSProperties => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
const DECOR = [
  { e: "⛵", x: 305, y: 150, s: 44 }, { e: "🐳", x: 42, y: 307, s: 48 }, { e: "🐙", x: 312, y: 462, s: 40 }, { e: "🌴", x: 44, y: 617, s: 42 }, { e: "🐠", x: 312, y: 772, s: 36 },
  { e: "🧭", x: 40, y: 927, s: 42 }, { e: "🦀", x: 315, y: 1082, s: 38 }, { e: "🐚", x: 44, y: 1237, s: 36 }, { e: "🚢", x: 308, y: 1392, s: 46 },
];

export default function ThemeMap() {
  const r = useRouter();
  const [pf, setPf] = useState<Profil | null>(null);
  const [p, setP] = useState<Prog>({});
  const [all, setAll] = useState(false);
  useEffect(() => {
    const x = getProfil();
    if (!x) { r.replace("/"); return; }
    setPf(x); setP(loadProg());
    void pullMerge(idOf(x.nama, x.absen)).then(() => setP(loadProg())); // hasil dari perangkat lain ikut tampil
  }, [r]);
  if (!pf) return null;

  const n = (slug: string) => GAMES.filter((g) => finished(p[slug]?.[g.id])).length;
  const full = (i: number) => n(themes[i].slug) === GAMES.length;
  const open = (i: number) => all || i === 0 || full(i - 1);
  const doneAll = themes.every((_, i) => full(i));
  const cur = Math.max(0, themes.findIndex((_, k) => open(k) && !full(k)));

  return (
    <main className="mx-auto w-full max-w-[520px] px-3 py-5 lg:max-w-[600px]">
      <div className="card flex items-center gap-3 bg-white p-3" style={{ "--c": "#ffd23f" } as CSSProperties}>
        <span className="bob"><Avatar look={pf.avatar} size={64} /></span>
        <div className="min-w-0">
          <p className="truncate text-xl font-extrabold">{pf.nama}</p>
          <p className="text-sm font-bold">No. absen {pf.absen}</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-xl font-extrabold">⭐ {points(p)} poin</p>
          <Link href="/siswa" className="mr-3 text-sm font-bold underline">📊 Dashboard</Link>
          <Link href="/" className="text-sm font-bold underline">Ganti profil</Link>
        </div>
      </div>

      <h1 className="mt-5 text-center text-3xl font-extrabold">🗺️ Peta Petualangan</h1>
      <p className="text-center font-bold">Taklukkan 9 pulau untuk menemukan harta karun! Selesaikan semua game di satu pulau untuk membuka pulau berikutnya.</p>
      <label className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-1 text-sm font-bold">
        <input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> Buka semua tema (mode guru)
      </label>

      <div className="relative mt-5 overflow-hidden rounded-[2rem] border-4 border-white shadow-xl" style={{ aspectRatio: `${W} / ${H}`, background: "linear-gradient(#9fdcff, #c9ecff 25%, #d9f7ff 60%, #ffeccc 100%)" }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {Array.from({ length: 28 }, (_, k) => <path key={k} d="M0 0 q8 -7 16 0 t16 0 t16 0" transform={`translate(${((k * 97) % 300) + 10} ${60 + k * 58})`} stroke="#fff" strokeWidth="3" fill="none" opacity=".6" strokeLinecap="round" />)}
          <g className="drift" fill="#fff" opacity=".85"><ellipse cx="90" cy="30" rx="40" ry="12" /><ellipse cx="120" cy="40" rx="30" ry="10" /></g>
          <g className="drift" fill="#fff" opacity=".7" style={{ animationDuration: "13s" }}><ellipse cx="280" cy="620" rx="36" ry="11" /><ellipse cx="305" cy="630" rx="26" ry="9" /></g>
          {route.slice(0, -1).map((a, i) => {
            // Jalur menyala emas jika pulau tujuannya sudah terbuka (segmen terakhir: setelah semua pulau selesai).
            const b = route[i + 1], lit = i === 0 || (i <= themes.length - 1 ? open(i) : doneAll);
            return <g key={i}><path d={seg(a, b)} stroke={lit ? "#f0c96a" : "#e3d3b8"} strokeWidth="30" fill="none" strokeLinecap="round" /><path d={seg(a, b)} stroke="#fff" strokeOpacity=".85" strokeWidth="3.5" fill="none" strokeDasharray="2 11" strokeLinecap="round" /></g>;
          })}
          {nodes.map((q, i) => (
            <g key={i}>
              <ellipse cx={q.x} cy={q.y + 4} rx="68" ry="54" fill="#fff" opacity=".5" />
              <ellipse cx={q.x} cy={q.y + 4} rx="59" ry="45" fill="#f2d9a6" />
              <ellipse cx={q.x} cy={q.y} rx="50" ry="37" fill={i % 2 ? "#b7e6a0" : "#9fd98a"} />
              <ellipse cx={q.x} cy={q.y + 4} rx="59" ry="45" fill="none" stroke={themes[i].c} strokeWidth="3" opacity=".8" />
            </g>
          ))}
          <ellipse cx={START.x} cy={START.y + 8} rx="46" ry="34" fill="#f2d9a6" /><ellipse cx={END.x} cy={END.y + 6} rx="70" ry="50" fill="#ffe08a" />
        </svg>

        {DECOR.map((d, i) => (
          <span key={i} className="bob absolute -translate-x-1/2 -translate-y-1/2" style={{ ...pct(d.x, d.y), animationDelay: `${i * 0.35}s` }}><Illus e={d.e} size={d.s} /></span>
        ))}

        <div className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={pct(START.x, START.y)}>
          <span className="bob block"><Illus e="🚩" size={44} /></span>
          <span className="rounded-full bg-white px-2 py-0.5 text-[0.65rem] font-extrabold shadow">MULAI</span>
        </div>

        {themes.map((t, i) => {
          const o = open(i), done = full(i), c = n(t.slug), here = i === cur && !doneAll;
          const circle = (
            <span className={`relative grid aspect-square w-full place-items-center rounded-full border-4 bg-white shadow-lg ${o ? "" : "grayscale"}`} style={{ borderColor: t.c }}>
              {here && <span className="absolute inset-0 rounded-full border-4 opacity-60 motion-safe:animate-ping" style={{ borderColor: t.c }} />}
              <Illus e={t.e} size={46} />
              <span className="absolute -left-1 -top-1 grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold shadow" style={{ background: t.c, color: "#2b2350" }}>{i + 1}</span>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 text-[0.65rem] font-extrabold shadow">{done ? "✅ Selesai" : o ? `${c}/${GAMES.length}` : "🔒"}</span>
            </span>
          );
          return (
            <div key={t.slug} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ ...pct(nodes[i].x, nodes[i].y), width: "22%" }}>
              {here && (
                <div className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-[105%] text-center">
                  <span className="block whitespace-nowrap rounded-full bg-[#ffd23f] px-2 py-0.5 text-[0.6rem] font-extrabold shadow">Kamu di sini!</span>
                  <span className="bob block"><Avatar look={pf.avatar} size={44} view="head" /></span>
                </div>
              )}
              {o ? <Link href={`/tema/${t.slug}`} aria-label={`Pulau ${i + 1}: ${t.id}`} className="wiggle block">{circle}</Link> : <div aria-label={`Pulau ${i + 1}: ${t.id}, terkunci`} role="img">{circle}</div>}
              <p className="mt-3 rounded-lg bg-white/85 px-1 py-0.5 text-center text-[0.68rem] font-extrabold leading-tight shadow">Lv.{i + 1} · {t.id}{i === themes.length - 1 ? " 👑" : ""}</p>
            </div>
          );
        })}

        <div className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ ...pct(END.x, END.y), width: "34%" }}>
          {doneAll ? <Link href="/siswa" className="block"><span className="bob block"><Illus e="🏆" size={60} /></span></Link> : <span className="block grayscale"><Illus e="🏆" size={60} /></span>}
          <p className="rounded-lg bg-white/90 px-1 py-0.5 text-[0.7rem] font-extrabold leading-tight shadow">{doneAll ? "Harta Karun! Lihat dashboard" : "🔒 Harta Karun: selesaikan semua pulau"}</p>
        </div>
      </div>
    </main>
  );
}
