"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ACCS, BGS, DEFAULT_LOOK, FACES, HAIRC, HAIRS, HIJABS, MOODS, OUTC, OUTFITS, SKINS, type Look, type Opt } from "@/lib/data";
import { getProfil, idOf, loadProg, points, setProfil } from "@/lib/util";
import { Illus } from "@/components/Illus";
import Avatar from "@/components/Avatar";
import Hero from "@/components/Hero";

const TABS = [["sex", "Karakter", "🧒"], ["skin", "Kulit", "🖐️"], ["face", "Wajah", "🙂"], ["hair", "Rambut", "💇"], ["hc", "Warna Rambut", "🎨"], ["hijab", "Hijab", "🧕"],
  ["outfit", "Baju", "👕"], ["oc", "Warna Baju", "🌈"], ["acc", "Aksesori", "🕶️"], ["mood", "Ekspresi", "😄"], ["bg", "Latar", "🖼️"]] as const;
const SW: Record<string, string[]> = { skin: SKINS, hc: HAIRC, oc: OUTC, bg: BGS.map((b) => b[1]) };
const LIST: Record<string, Opt[]> = { sex: [{ n: "Laki-laki", min: 0 }, { n: "Perempuan", min: 0 }], face: FACES, hair: HAIRS, hijab: HIJABS, outfit: OUTFITS, acc: ACCS, mood: MOODS };
const LET = ["#ffd23f", "#ff8fc0", "#7fd8ff", "#a8f0c6", "#ffb36b"];
const shadow = { textShadow: "0 3px 0 #2b2350, 0 0 10px #2b2350" };
const rnd = (n: number) => Math.floor(Math.random() * n);
const pick1 = <T,>(a: T[]) => a[rnd(a.length)];

export default function Masuk() {
  const r = useRouter();
  const [nama, setNama] = useState("");
  const [absen, setAbsen] = useState("");
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const [pts, setPts] = useState(0);
  const [tab, setTab] = useState("sex");
  useEffect(() => { const p = getProfil(); if (p) { setNama(p.nama); setAbsen(p.absen); setLook(p.avatar); } }, []);
  useEffect(() => { setPts(nama.trim() && absen.trim() ? points(loadProg(idOf(nama, absen))) : 0); }, [nama, absen]);

  const side = look.sex ? "g" : "b";
  const tabs = TABS.filter((t) => t[0] !== "hijab" || look.sex === 1);
  const cur = tabs.some((t) => t[0] === tab) ? tab : "sex";
  const need = Math.max(FACES[look.face].min, look.hijab ? HIJABS[look.hijab].min : HAIRS[look.hair].min, OUTFITS[look.outfit].min, MOODS[look.mood].min, ...look.acc.map((a) => ACCS[a].min));
  const can = !!nama.trim() && !!absen.trim() && need <= pts;

  const preview = (k: string, i: number): Look =>
    k === "sex" ? { ...look, sex: i, hair: i ? 5 : 0, hijab: 0, outfit: 0, acc: [] } : k === "hair" ? { ...look, hair: i, hijab: 0 } : k === "acc" ? { ...look, acc: [i] } : ({ ...look, [k]: i } as Look);
  const on = (k: string, i: number) => k === "acc" ? look.acc.includes(i) : k === "hair" ? look.hijab === 0 && look.hair === i : k === "bg" ? (look.bg ?? 0) === i : look[k as keyof Look] === i;
  function choose(k: string, i: number) {
    if (k === "acc") setLook({ ...look, acc: look.acc.includes(i) ? look.acc.filter((x) => x !== i) : [...look.acc, i] });
    else if (k === "sex") setLook({ ...look, sex: i, hair: i ? 5 : 0, hijab: 0, outfit: 0, acc: look.acc.filter((a) => !ACCS[a].f || ACCS[a].f === (i ? "g" : "b")) });
    else if (k === "hair") setLook({ ...look, hair: i, hijab: 0 });
    else setLook({ ...look, [k]: i } as Look);
  }
  // Acak karakter dari pilihan yang sudah terbuka.
  function acak() {
    const okI = (l: Opt[]) => l.map((o, i) => ({ o, i })).filter(({ o }) => o.min <= pts && (!o.f || o.f === side)).map(({ i }) => i);
    const hj = okI(HIJABS).filter((i) => i > 0);
    setLook({
      sex: look.sex, skin: rnd(SKINS.length), face: pick1(okI(FACES)), hair: pick1(okI(HAIRS)), hijab: look.sex && hj.length && Math.random() < 0.4 ? pick1(hj) : 0, hc: rnd(HAIRC.length),
      mood: pick1(okI(MOODS)), outfit: pick1(okI(OUTFITS)), oc: rnd(OUTC.length), acc: [...okI(ACCS)].sort(() => Math.random() - 0.5).slice(0, rnd(3)), bg: rnd(BGS.length),
    });
  }
  function go(e: React.FormEvent) {
    e.preventDefault();
    if (!can) return;
    setProfil({ nama: nama.trim(), absen: absen.trim(), avatar: look });
    r.push("/peta");
  }
  const field = "w-full rounded-2xl border-4 border-[#ffd23f] bg-white px-4 py-2 text-xl font-bold";
  const opts = (LIST[cur] ?? []).map((o, i) => ({ o, i })).filter(({ o }) => !o.f || o.f === side);

  return (
    <main className="mx-auto max-w-2xl px-4 py-6 text-center">
      <div className="relative overflow-hidden rounded-[2.2rem] px-4 py-12 text-white shadow-xl">
        <Hero />
        <div className="relative">
          <p className="wiggle mx-auto mb-3 w-fit rounded-full bg-white px-5 py-1 text-xl font-extrabold text-[#2b2350]">🔥 <span className="arab inline-block">حَمَاسٌ وَنَشَاطٌ!</span> 🔥</p>
          <p className="arab text-7xl font-extrabold" style={{ textShadow: "0 5px 0 #2b2350" }}>مَرْحَبًا</p>
          <h1 className="text-6xl font-extrabold" aria-label="Ma'warabic">
            {"Ma’warabic".split("").map((c, i) => <span key={i} className="bob inline-block" style={{ color: LET[i % LET.length], animationDelay: `${i * 0.12}s`, textShadow: "0 4px 0 #2b2350" }}>{c}</span>)}
          </h1>
          <p className="arab mt-2 text-2xl font-extrabold" style={shadow}>هَيَّا بِنَا نَتَعَلَّمِ اللُّغَةَ الْعَرَبِيَّةَ بِاللَّعِبِ!</p>
        </div>
      </div>

      <ol className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-extrabold">
        {["Isi datamu", "Buat karaktermu", "Mulai petualangan"].map((t, i) => (
          <li key={t} className="flex items-center gap-2 rounded-full bg-white/90 py-1 pl-1 pr-4 shadow"><span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: ["#ff8fc0", "#5aa0ff", "#2fbf71"][i] }}>{i + 1}</span>{t}</li>
        ))}
      </ol>

      <form onSubmit={go} className="mt-5 grid gap-5 text-left">
        <section className="card relative bg-white p-5" style={{ "--c": "#ffb36b", borderStyle: "dashed" } as CSSProperties}>
          <p className="absolute -top-4 left-5 rounded-full bg-[#ffb36b] px-4 py-0.5 text-sm font-extrabold">🎫 Kartu Petualang</p>
          <label className="mt-2 block font-extrabold">✏️ Namamu
            <input className={field} value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Tulis namamu" maxLength={30} autoComplete="off" />
          </label>
          <label className="mt-3 block font-extrabold">🔢 Nomor absen
            <input className={field} value={absen} onChange={(e) => setAbsen(e.target.value.replace(/\D/g, ""))} placeholder="Contoh: 7" inputMode="numeric" maxLength={3} />
          </label>
        </section>

        <section className="card relative bg-white p-4" style={{ "--c": "#a78bfa" } as CSSProperties}>
          <p className="absolute -top-4 left-5 rounded-full bg-[#a78bfa] px-4 py-0.5 text-sm font-extrabold text-white">✨ Ruang Ganti Karakter · ⭐ {pts} poin</p>
          <div className="relative mt-3 grid h-72 place-items-center overflow-hidden rounded-3xl" style={{ background: "radial-gradient(circle at 50% 35%, #fff 0, #ffe9f3 38%, #e6dcff 100%)" }}>
            <span className="spin absolute -inset-[50%] opacity-40" style={{ background: "conic-gradient(#ffd23f55, transparent 18%, #ff8fc055, transparent 40%, #7fd8ff55, transparent 62%, #a8f0c655, transparent 85%)" }} />
            <div className="bob relative"><Avatar look={look} size={210} /></div>
            <span className="absolute bottom-5 h-5 w-44 rounded-[50%] bg-black/10 blur-sm" />
            <span className="absolute bottom-2 rounded-full bg-white px-4 py-1 text-sm font-extrabold shadow">{nama.trim() || "Teman Baru"} ✨</span>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button type="button" className="btn" onClick={acak} style={{ "--c": "#ffd23f" } as CSSProperties}>🎲 Acak karakter</button>
            <button type="button" className="btn" onClick={() => setLook({ ...DEFAULT_LOOK, sex: look.sex, hair: look.sex ? 5 : 0 })} style={{ "--c": "#e6dcff" } as CSSProperties}>↺ Atur ulang</button>
          </div>
          <p className="mt-2 text-center text-sm font-bold">Kumpulkan poin dari jawaban benar untuk membuka gaya yang lebih keren.</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2" role="tablist">
            {tabs.map(([k, n, e]) => (
              <button type="button" key={k} role="tab" aria-selected={cur === k} onClick={() => setTab(k)}
                className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-sm font-extrabold ${cur === k ? "bg-[#ff8fc0] shadow-[0_3px_0_#c24f86]" : "bg-[#f3ecff]"}`}><Illus e={e} size={22} />{n}</button>
            ))}
          </div>
          {SW[cur] ? (
            <div className="mt-2 flex flex-wrap gap-3">
              {SW[cur].map((c, i) => (
                <button type="button" key={c} aria-label={`Warna ${i + 1}`} aria-pressed={on(cur, i)} onClick={() => choose(cur, i)}
                  className={`wiggle h-12 w-12 rounded-full border-4 ${on(cur, i) ? "border-[#2b2350] ring-4 ring-[#ffd23f]" : "border-white shadow"}`} style={{ background: c }} />
              ))}
            </div>
          ) : (
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {opts.map(({ o, i }) => (
                <button type="button" key={o.n} disabled={o.min > pts} aria-pressed={on(cur, i)} onClick={() => choose(cur, i)}
                  className={`wiggle flex flex-col items-center rounded-2xl p-1 text-xs font-extrabold disabled:opacity-60 ${on(cur, i) ? "bg-[#ffd23f] ring-4 ring-[#2b2350]" : "bg-[#f3ecff]"}`}>
                  <Avatar look={preview(cur, i)} size={64} />
                  <span>{o.n}{o.min > pts && ` 🔒${o.min}`}</span>
                </button>
              ))}
            </div>
          )}
          {cur === "acc" && <p className="mt-2 text-xs font-bold">Aksesori bisa dipakai bersamaan. Ketuk lagi untuk melepas.</p>}
        </section>

        <button type="submit" disabled={!can} className="btn w-full justify-center py-3 text-3xl" style={{ "--c": "#ff8fc0" } as CSSProperties}>🚀 Mulai Petualangan!</button>
        {!can && <p className="-mt-2 text-center text-sm font-bold">Isi nama dan nomor absen dulu, ya!</p>}
      </form>
      <p className="mt-5 text-sm font-bold"><Link href="/guru" className="underline">Masuk sebagai guru</Link></p>
    </main>
  );
}
