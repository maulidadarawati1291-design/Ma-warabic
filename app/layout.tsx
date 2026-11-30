import type { Metadata } from "next";
import Bg from "@/components/Bg";
import Link from "next/link";
import Bgm from "@/components/Bgm";
import Feedback from "@/components/Feedback";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ma'warabic – Belajar Bahasa Arab Seru",
  description: "Belajar bahasa Arab sambil bermain: kamus bergambar, kuis, cocokkan kartu, dan pecah balon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans min-h-screen">
        <Bg />
        <Feedback />
        <Bgm />
        <div className="relative z-10">
          <header className="topbar sticky top-0 z-30 flex items-center gap-2 border-b border-white/50 bg-white/60 px-3 py-2 backdrop-blur">
            <Link href="/peta" className="flex items-center gap-2" aria-label="Ma’warabic, ke Peta Petualangan">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ikon.png" alt="" width={40} height={40} className="rounded-xl shadow" />
              <span className="text-lg font-extrabold">Ma’warabic</span>
            </Link>
          </header>
          {children}
        </div>
        <footer className="relative z-10 px-4 pb-6 text-center text-xs font-semibold">
          Ilustrasi: Noto Emoji © Google (Apache 2.0) dan Twemoji (CC-BY 4.0).
        </footer>
      </body>
    </html>
  );
}
