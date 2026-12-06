// Data donasi dari webhook SociaBuzz (server saja).
// - Produksi: Upstash Redis (env yang sama dengan komentar/Premium).
// - Tanpa env: memori proses (demo; hilang saat restart).
//
// Struktur Redis:
//   dw:don:item:{id}  JSON satu donasi
//   dw:don:rank       sorted set (skor = nominal, tertinggi di depan; seri → yang lebih baru di depan)
//   dw:don:seen       set id yang sudah diproses (anti dobel)
//   dw:don:stats      hash { count, sum }
import { persistent, redis } from './commentStore';
import { DONATION_LIST_LIMIT, type DonationPublic } from './support';

export interface DonationStats { count: number; sum: number }

const g = globalThis as unknown as { __dwDonations?: Map<string, DonationPublic> };
const mem = (): Map<string, DonationPublic> => (g.__dwDonations ??= new Map<string, DonationPublic>());

const ITEM = (id: string) => `dw:don:item:${id}`;
const RANK = 'dw:don:rank';
const SEEN = 'dw:don:seen';
const STATS = 'dw:don:stats';

/** Skor urut: nominal dulu, lalu waktu (pecahan kecil) sebagai pemecah seri. */
const scoreOf = (d: DonationPublic) => d.amount + d.ts / 1e14;

const byTop = (a: DonationPublic, b: DonationPublic) => b.amount - a.amount || b.ts - a.ts;

/** true = donasi baru tersimpan; false = sudah pernah diterima (duplikat). */
export async function saveDonation(d: DonationPublic): Promise<boolean> {
  if (!persistent) {
    const m = mem();
    if (m.has(d.id)) return false;
    m.set(d.id, d);
    return true;
  }
  const added = Number(await redis(['SADD', SEEN, d.id]));
  if (!added) return false;
  await redis(['SET', ITEM(d.id), JSON.stringify(d)]);
  await redis(['ZADD', RANK, scoreOf(d), d.id]);
  await redis(['HINCRBY', STATS, 'count', 1]);
  await redis(['HINCRBY', STATS, 'sum', Math.round(d.amount)]);
  return true;
}

/** Donasi diurutkan dari nominal tertinggi ke terendah. */
export async function listTopDonations(limit = DONATION_LIST_LIMIT): Promise<DonationPublic[]> {
  if (!persistent) return Array.from(mem().values()).sort(byTop).slice(0, limit);

  const ids: string[] = (await redis(['ZREVRANGE', RANK, 0, limit - 1])) ?? [];
  if (!ids.length) return [];
  const raw: (string | null)[] = (await redis(['MGET', ...ids.map(ITEM)])) ?? [];
  const rows: DonationPublic[] = [];
  for (const r of raw) {
    if (!r) continue;
    try {
      const d = JSON.parse(r) as DonationPublic;
      if (d && typeof d.id === 'string') rows.push(d);
    } catch { /* lewati data rusak */ }
  }
  return rows;
}

export async function getDonationStats(): Promise<DonationStats> {
  if (!persistent) {
    const all = Array.from(mem().values());
    return { count: all.length, sum: all.reduce((t, d) => t + d.amount, 0) };
  }
  const flat: string[] = (await redis(['HGETALL', STATS])) ?? [];
  const o: Record<string, string> = {};
  for (let i = 0; i + 1 < flat.length; i += 2) o[flat[i]] = flat[i + 1];
  return { count: Number(o.count) || 0, sum: Number(o.sum) || 0 };
}

export { persistent as donationsPersistent };
