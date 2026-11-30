"use client";
import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ACCS, BGS, DEFAULT_LOOK, FACES, HAIRC, HAIRS, HIJABS, MOODS, OUTC, OUTFITS, SKINS, type Look, type Opt } from "@/lib/data";
import { getProfil, idOf, loadProg, points, pullMerge, setProfil } from "@/lib/util";
import { Illus } from "@/components/Illus";
import Avatar, { type View } from "@/components/Avatar";

const TABS = [["sex", "Karakter", "🧒"], ["skin", "Kulit", "🖐️"], ["face", "Wajah", "🙂"], ["hair", "Rambut", "💇"], ["hc", "Warna Rambut", "🎨"], ["hijab", "Hijab", "🧕"],
  ["outfit", "Baju", "👕"], ["oc", "Warna Baju", "🌈"], ["acc", "Aksesori", "🕶️"], ["mood", "Ekspresi", "😄"], ["bg", "Latar", "🖼️"]] as const;
const SW: Record<string, string[]> = { skin: SKINS, hc: HAIRC, oc: OUTC, bg: BGS.map((b) => b[1]) };
const LIST: Record<string, Opt[]> = { sex: [{ n: "Laki-laki", min: 0 }, { n: "Perempuan", min: 0 }], face: FACES, hair: HAIRS, hijab: HIJABS, outfit: OUTFITS, acc: ACCS, mood: MOODS };
const LET = ["#ffd23f", "#ff8fc0", "#7fd8ff", "#a8f0c6", "#ffb36b"];
const STEPS = ["Selamat datang", "Isi datamu", "Buat karakter", "Mulai!"];
const shadow = { textShadow: "0 3px 0 #2b2350, 0 0 10px #2b2350" };
const rnd = (n: number) => Math.floor(Math.random() * n);
const pick1 = <T,>(a: T[]) => a[rnd(a.length)];

export default function Masuk() {
  const r = useRouter();
  const [slide, setSlide] = useState(0);
  const [nama, setNama] = useState("");
  const [absen, setAbsen] = useState("");
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const [pts, setPts] = useState(0);
  const [tab, setTab] = useState("sex");
  const [busy, setBusy] = useState(false);
  useEffect(() => { const p = getProfil(); if (p) { setNama(p.nama); setAbsen(p.absen); setLook(p.avatar); } }, []);
  useEffect(() => { setPts(nama.trim() && absen.trim() ? points(loadProg(idOf(nama, absen))) : 0); }, [nama, absen]);
  // Setiap slide punya lagu sendiri.
  useEffect(() => { window.dispatchEvent(new CustomEvent("mw-bgm", { detail: `login${slide + 1}` })); }, [slide]);
  useEffect(() => () => { window.dispatchEvent(new CustomEvent("mw-bgm", { detail: null })); }, []);
  // Di slide pertama, bilah logo di atas disembunyikan karena ikon sudah menjadi sorotan.
  useEffect(() => { const d = document.documentElement; if (slide === 0) d.dataset.hero = "1"; else delete d.dataset.hero; return () => { delete d.dataset.hero; }; }, [slide]);

  const side = look.sex ? "g" : "b";
  const tabs = TABS.filter((t) => t[0] !== "hijab" || look.sex === 1);
  const cur = tabs.some((t) => t[0] === tab) ? tab : "sex";
  const need = Math.max(FACES[look.face].min, look.hijab ? HIJABS[look.hijab].min : HAIRS[look.hair].min, OUTFITS[look.outfit].min, MOODS[look.mood].min, ...look.acc.map((a) => ACCS[a].min));
  const dataOk = !!nama.trim() && !!absen.trim();
  const tv: View = cur === "outfit" || cur === "oc" ? "full" : "head";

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
  // Saat lanjut dari slide data: ambil hasil lama dari server (jika pernah masuk dari perangkat lain).
  async function lanjutData() {
    setBusy(true);
    const rec = await pullMerge(idOf(nama, absen));
    if (rec?.avatar && typeof rec.avatar.sex === "number" && Array.isArray(rec.avatar.acc)) setLook(rec.avatar);
    setPts(points(loadProg(idOf(nama, absen))));
    setBusy(false); setSlide(2);
  }
  function mulai() {
    if (!dataOk || need > pts) return;
    setProfil({ nama: nama.trim(), absen: absen.trim(), avatar: look });
    r.push("/peta");
  }
  const field = "w-full rounded-2xl border-4 border-[#ffd23f] bg-white px-4 py-2 text-xl font-bold";
  const opts = (LIST[cur] ?? []).map((o, i) => ({ o, i })).filter(({ o }) => !o.f || o.f === side);
  const nav = (ok: boolean, label = "Lanjut ▶") => (
    <div className="mt-5 flex gap-3">
      <button type="button" className="btn flex-1 justify-center" style={{ "--c": "#e6dcff" } as CSSProperties} onClick={() => setSlide(slide - 1)}>◀ Kembali</button>
      <button type="button" disabled={!ok} className="btn flex-[2] justify-center text-xl" style={{ "--c": "#ff8fc0" } as CSSProperties} onClick={() => setSlide(slide + 1)}>{label}</button>
    </div>
  );
  const stage = (size: number, h: string, view: View) => (
    <div className={`relative mx-auto grid ${h} place-items-center overflow-hidden rounded-3xl`} style={{ background: "radial-gradient(circle at 50% 35%, #fff 0, #ffe9f3 38%, #e6dcff 100%)" }}>
      <span className="spin absolute -inset-[50%] opacity-40" style={{ background: "conic-gradient(#ffd23f55, transparent 18%, #ff8fc055, transparent 40%, #7fd8ff55, transparent 62%, #a8f0c655, transparent 85%)" }} />
      <div className="bob relative -mt-4"><Avatar look={look} size={size} view={view} /></div>
      <span className="absolute bottom-2 rounded-full bg-white px-4 py-1 text-sm font-extrabold shadow">{nama.trim() || "Teman Baru"} ✨</span>
    </div>
  );

  return (
    <main className="mx-auto max-w-xl px-4 py-6 text-center">
      {slide > 0 && (
      <ol className="mb-4 flex justify-center gap-2" aria-label="Langkah">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === slide ? "step" : undefined} className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold shadow ${i === slide ? "bg-[#ff8fc0]" : i < slide ? "bg-[#a8f0c6]" : "bg-white/80"}`}>
            <span>{i < slide ? "✔" : i + 1}</span>{i === slide && <span>{s}</span>}
          </li>
        ))}
      </ol>
      )}

      <div key={slide} className="slide-in">
        {slide === 0 && (
          <section className="relative mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center gap-4 text-center">
            {/* Latar halaman pertama: krem lembut dan bukit tenang, serasi dengan ikon. */}
            <div aria-hidden="true" className="fixed inset-0 -z-10" style={{ background: "radial-gradient(circle at 50% 30%, #fff8f0 0, #f4ebe0 55%, #ebdccb 100%)" }}>
              <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute bottom-0 h-36 w-full">
                <path d="M0 120 Q300 40 600 110 T1200 100 V220 H0Z" fill="#e9b99b" opacity=".55" />
                <path d="M0 170 Q300 110 620 165 T1200 150 V220 H0Z" fill="#8fa182" opacity=".55" />
              </svg>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ikon.png" alt="Ikon Ma’warabic" width={176} height={176} className="bob rounded-[2.4rem]" style={{ boxShadow: "0 24px 48px -14px rgba(201,123,92,.6)" }} />
            <h1 className="mt-3 text-5xl font-extrabold sm:text-6xl" style={{ color: "#5a3e36" }}>Ma’warabic</h1>
            <p className="arab text-4xl font-extrabold" style={{ color: "#c97b5c" }}>مَرْحَبًا</p>
            <p className="arab max-w-xs text-lg font-bold" style={{ color: "#5a3e36", opacity: 0.8 }}>هَيَّا بِنَا نَتَعَلَّمِ اللُّغَةَ الْعَرَبِيَّةَ بِاللَّعِبِ!</p>
            <button type="button" className="btn mt-4 w-full max-w-xs justify-center py-3 text-2xl" style={{ "--c": "#b5654a", color: "#fff8f0" } as CSSProperties} onClick={() => setSlide(1)}>Ayo Mulai ▶</button>
            <p className="arab text-base font-bold" style={{ color: "#8fa182" }}>حَمَاسٌ وَنَشَاطٌ</p>
            <p className="text-xs font-bold"><Link href="/guru" className="underline" style={{ color: "#5a3e36" }}>Masuk sebagai guru</Link></p>
          </section>
        )}

        {slide === 1 && (
          <>
            <section className="card relative bg-white p-6 text-left" style={{ "--c": "#ffb36b", borderStyle: "dashed" } as CSSProperties}>
              <p className="absolute -top-4 left-5 rounded-full bg-[#ffb36b] px-4 py-0.5 text-sm font-extrabold">🎫 Kartu Petualang</p>
              <h2 className="mt-2 text-3xl font-extrabold">Isi datamu</h2>
              <p className="mb-3 font-bold">Supaya hasil belajarmu tersimpan rapi.</p>
              <label className="block font-extrabold">✏️ Namamu
                <input className={field} value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Tulis namamu" maxLength={30} autoComplete="off" />
              </label>
              <label className="mt-3 block font-extrabold">🔢 Nomor absen
                <input className={field} value={absen} onChange={(e) => setAbsen(e.target.value.replace(/\D/g, ""))} placeholder="Contoh: 7" inputMode="numeric" maxLength={3} />
              </label>
              {pts > 0 && <p className="mt-3 rounded-2xl bg-[#fff4d1] p-2 text-center font-extrabold">Selamat datang kembali! ⭐ {pts} poinmu masih tersimpan.</p>}
            </section>
            <div className="mt-5 flex gap-3">
              <button type="button" className="btn flex-1 justify-center" style={{ "--c": "#e6dcff" } as CSSProperties} onClick={() => setSlide(0)}>◀ Kembali</button>
              <button type="button" disabled={!dataOk || busy} className="btn flex-[2] justify-center text-xl" style={{ "--c": "#ff8fc0" } as CSSProperties} onClick={lanjutData}>{busy ? "Memeriksa…" : "Lanjut ▶"}</button>
            </div>
          </>
        )}

        {slide === 2 && (
          <>
            <section className="card relative bg-white p-4" style={{ "--c": "#a78bfa" } as CSSProperties}>
              <p className="absolute -top-4 left-5 rounded-full bg-[#a78bfa] px-4 py-0.5 text-sm font-extrabold text-white">✨ Ruang Ganti Karakter · ⭐ {pts} poin</p>
              <div className="mt-3">{stage(190, "h-80", "full")}</div>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <button type="button" className="btn" onClick={acak} style={{ "--c": "#ffd23f" } as CSSProperties}>🎲 Acak karakter</button>
                <button type="button" className="btn" onClick={() => setLook({ ...DEFAULT_LOOK, sex: look.sex, hair: look.sex ? 5 : 0 })} style={{ "--c": "#e6dcff" } as CSSProperties}>↺ Atur ulang</button>
              </div>
              <p className="mt-2 text-center text-sm font-bold">Kumpulkan poin dari jawaban benar untuk membuka gaya yang lebih keren.</p>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-2 text-left" role="tablist">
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
                      <Avatar look={preview(cur, i)} size={tv === "full" ? 52 : 64} view={tv} />
                      <span>{o.n}{o.min > pts && ` 🔒${o.min}`}</span>
                    </button>
                  ))}
                </div>
              )}
              {cur === "acc" && <p className="mt-2 text-xs font-bold">Aksesori bisa dipakai bersamaan. Ketuk lagi untuk melepas.</p>}
            </section>
            {need > pts && <p className="mt-3 font-bold text-red-700">Ada pilihan yang belum terbuka. Pilih yang tanpa gembok dulu, ya!</p>}
            {nav(need <= pts)}
          </>
        )}

        {slide === 3 && (
          <>
            <section className="card bg-white p-5" style={{ "--c": "#2fbf71" } as CSSProperties}>
              <h2 className="text-3xl font-extrabold">Siap berpetualang, {nama.trim()}? 🚀</h2>
              <p className="mb-3 font-bold">No. absen {absen} · ⭐ {pts} poin</p>
              {stage(170, "h-72", "full")}
              <p className="mt-3 font-bold">Ada 9 tema seru menantimu. Dengarkan, jawab, dan kumpulkan bintang sebanyak-banyaknya!</p>
            </section>
            <div className="mt-5 flex gap-3">
              <button type="button" className="btn flex-1 justify-center" style={{ "--c": "#e6dcff" } as CSSProperties} onClick={() => setSlide(2)}>◀ Ubah karakter</button>
            </div>
            <button type="button" className="btn mt-3 w-full justify-center py-3 text-3xl" style={{ "--c": "#ff8fc0" } as CSSProperties} onClick={mulai}>🚀 Mulai Petualangan!</button>
          </>
        )}
      </div>
    </main>
  );
}
