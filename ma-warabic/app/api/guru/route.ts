import { NextResponse } from "next/server";
import { KEY, kv, kvReady } from "@/lib/kv";

export const dynamic = "force-dynamic";

// Guru mengambil data seluruh siswa dari semua perangkat. Dilindungi PIN yang diperiksa di server.
export async function POST(req: Request) {
  if (!kvReady()) return NextResponse.json({ ok: false }, { status: 503 });
  const { pin } = (await req.json().catch(() => ({}))) as { pin?: unknown };
  const PIN = process.env.GURU_PIN ?? process.env.NEXT_PUBLIC_GURU_PIN ?? "guru123";
  if (pin !== PIN) return NextResponse.json({ ok: false }, { status: 401 });
  try {
    const flat = await kv(["HGETALL", KEY]);
    const siswa: unknown[] = [];
    if (Array.isArray(flat)) for (let i = 1; i < flat.length; i += 2) { try { siswa.push(JSON.parse(String(flat[i]))); } catch {} }
    return NextResponse.json({ siswa });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
