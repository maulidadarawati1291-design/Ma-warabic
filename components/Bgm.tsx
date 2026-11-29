"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { play, setMuted, unlock, type TrackId } from "@/lib/bgm";

const byPath = (p: string): TrackId => (p === "/" ? "login1" : p === "/peta" ? "peta" : p.startsWith("/tema") ? "tema" : "dash");

export default function Bgm() {
  const path = usePathname() ?? "/";
  const [mute, setMute] = useState(false);
  const [over, setOver] = useState<TrackId | null>(null);
  useEffect(() => {
    try { setMute(localStorage.getItem("mw-bgm-mute") === "1"); } catch {}
    const go = () => unlock();
    const h = (e: Event) => setOver((e as CustomEvent<TrackId | null>).detail);
    window.addEventListener("pointerdown", go, { once: true });
    window.addEventListener("mw-bgm", h);
    return () => { window.removeEventListener("pointerdown", go); window.removeEventListener("mw-bgm", h); };
  }, []);
  const id = over ?? byPath(path);
  useEffect(() => { setMuted(mute); }, [mute]);
  useEffect(() => { play(id); }, [id]);
  return (
    <button aria-label={mute ? "Nyalakan musik" : "Matikan musik"} aria-pressed={!mute}
      onClick={() => setMute((m) => { const n = !m; try { localStorage.setItem("mw-bgm-mute", n ? "1" : "0"); } catch {} return n; })}
      className="no-print fixed bottom-3 left-3 z-40 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-xl shadow-lg">{mute ? "🔇" : "🎵"}</button>
  );
}
