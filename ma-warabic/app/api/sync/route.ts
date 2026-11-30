import { NextResponse } from "next/server";
import { KEY, kv, kvReady } from "@/lib/kv";

export const dynamic = "force-dynamic";

type Res = { score: number; total: number; salah?: number; kata?: string[]; at?: number };
type Prog = Record<string, Record<string, Res>>;
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

// Membersihkan data kiriman siswa agar hanya berisi angka dan teks pendek yang wajar.
function cleanProg(x: unknown): Prog {
  const out: Prog = {};
  if (!x || typeof x !== "object") return out;
  for (const [slug, g] of Object.entries(x as Record<string, unknown>).slice(0, 20)) {
    if (!g || typeof g !== "object") continue;
    const gg: Record<string, Res> = {};
    for (const [gid, r] of Object.entries(g as Record<string, unknown>).slice(0, 20)) {
      const o = (r ?? {}) as Record<string, unknown>;
      const score = num(o.score), total = num(o.total);
      if (score === undefined || total === undefined) continue;
      gg[gid.slice(0, 20)] = { score, total, salah: num(o.salah), at: num(o.at), kata: Array.isArray(o.kata) ? o.kata.filter((k): k is string => typeof k === "string").slice(0, 40).map((k) => k.slice(0, 80)) : undefined };
    }
    out[slug.slice(0, 40)] = gg;
  }
  return out;
}

// Siswa mengambil datanya sendiri (dipakai saat masuk dari perangkat lain).
export async function GET(req: Request) {
  if (!kvReady()) return NextResponse.json({ ok: false }, { status: 503 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!id || id.length > 80) return NextResponse.json({ siswa: null });
  try {
    const v = await kv(["HGET", KEY, id]);
    return NextResponse.json({ siswa: typeof v === "string" ? JSON.parse(v) : null });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}

// Siswa mengirim hasilnya. Data digabung per game (yang lebih baru menang); "del" menghapus tema yang diulang dari awal.
export async function POST(req: Request) {
  if (!kvReady()) return NextResponse.json({ ok: false }, { status: 503 });
  try {
    const b = (await req.json()) as { id?: unknown; nama?: unknown; absen?: unknown; avatar?: unknown; prog?: unknown; del?: unknown };
    const id = typeof b.id === "string" ? b.id.slice(0, 80) : "";
    const nama = typeof b.nama === "string" ? b.nama.trim().slice(0, 40) : "";
    const absen = typeof b.absen === "string" ? b.absen.slice(0, 4) : "";
    if (!id || !nama || !absen) return NextResponse.json({ ok: false }, { status: 400 });
    const old = await kv(["HGET", KEY, id]);
    const cur = typeof old === "string" ? (JSON.parse(old) as { avatar?: unknown; prog?: Prog }) : null;
    const prog: Prog = cur?.prog ?? {};
    for (const [slug, g] of Object.entries(cleanProg(b.prog))) {
      prog[slug] = prog[slug] ?? {};
      for (const [gid, r] of Object.entries(g)) { const o = prog[slug][gid]; if (!o || (r.at ?? 0) >= (o.at ?? 0)) prog[slug][gid] = r; }
    }
    if (Array.isArray(b.del)) for (const s of b.del) if (typeof s === "string") delete prog[s];
    const avatar = b.avatar && typeof b.avatar === "object" ? b.avatar : cur?.avatar;
    await kv(["HSET", KEY, id, JSON.stringify({ id, nama, absen, avatar, prog, updated: Date.now() })]);
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
