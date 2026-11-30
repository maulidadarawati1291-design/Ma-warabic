// Penyimpanan online lewat Upstash Redis (hubungkan dari Vercel: Storage → Upstash Redis). Dipakai hanya di server.
export const KEY = "mawarabic:siswa";
const url = () => process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
export const kvReady = () => !!url() && !!token();
export async function kv(args: (string | number)[]): Promise<unknown> {
  const r = await fetch(url()!, { method: "POST", headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" }, body: JSON.stringify(args), cache: "no-store" });
  const j = (await r.json()) as { result?: unknown; error?: string };
  if (!r.ok || j.error) throw new Error(j.error ?? "kv error");
  return j.result;
}
