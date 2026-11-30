"use client";
import { useEffect, useState } from "react";

// Gambar kosakata memakai emoji 3D Noto (berkilau dan realistis). Ukuran besar memakai versi beranimasi.
// Jika satu sumber gagal dimuat, otomatis berpindah ke sumber berikutnya (Noto statis, lalu Twemoji).
const NOTO = "https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@main/png/512/emoji_u";
export const srcs = (e: string, anim = false) => {
  const c = [...e].map((x) => x.codePointAt(0)!.toString(16));
  const lite = c.includes("200d") ? c : c.filter((x) => x !== "fe0f");
  const base = [`${NOTO}${lite.join("_")}.png`, `https://cdn.jsdelivr.net/gh/jdecked/twemoji@latest/assets/svg/${lite.join("-")}.svg`];
  return anim ? [`https://fonts.gstatic.com/s/e/notoemoji/latest/${c.join("_")}/512.webp`, ...base] : base;
};

export function Illus({ e, size = 64 }: { e: string; size?: number }) {
  const list = srcs(e, size >= 72);
  const [i, setI] = useState(0);
  useEffect(() => { setI(0); }, [e]);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={list[i]} width={size} height={size} alt="" loading="lazy" onError={() => setI((n) => Math.min(n + 1, list.length - 1))} className="inline-block object-contain" style={{ filter: "drop-shadow(0 3px 3px rgba(0,0,0,.2))" }} />;
}

const KC = ["#ff6b6b", "#ffd23f", "#2fbf71", "#5aa0ff", "#ff5fa2", "#a78bfa"];
export function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 40 }, (_, i) => (
        <span key={i} className="confetti" style={{ left: `${(i * 37) % 100}%`, background: KC[i % 6], animationDelay: `${(i % 10) * 0.15}s`, animationDuration: `${2 + (i % 5) * 0.4}s` }} />
      ))}
    </div>
  );
}
