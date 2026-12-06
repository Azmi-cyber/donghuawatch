// Membaca payload webhook SociaBuzz. SociaBuzz tidak mempublikasikan dokumentasi resmi,
// jadi parser ini menerima beberapa nama field yang umum dan membuang yang tidak dikenal.
// Field yang diketahui dari integrasi pihak ketiga:
//   id, amount, currency, amount_settled, currency_settled, supporter, email_supporter, message, created_at
import { createHash, timingSafeEqual } from 'crypto';
import type { DonationPublic } from './support';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);

const pick = (o: Obj, keys: string[]): unknown => {
  for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== '') return o[k];
  return undefined;
};

const num = (v: unknown): number => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (typeof v === 'string') {
    const n = Number(v.trim().replace(/[^\d.-]/g, ''));
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
};

const clean = (v: unknown, max: number): string =>
  String(v ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/https?:\/\/\S+|www\.\S+/gi, '[link]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

const toTs = (v: unknown): number => {
  if (typeof v === 'number' && Number.isFinite(v)) return v < 1e12 ? v * 1000 : v;
  if (typeof v === 'string' && v.trim()) {
    if (/^\d+$/.test(v.trim())) { const n = Number(v); return n < 1e12 ? n * 1000 : n; }
    const t = Date.parse(v);
    if (!Number.isNaN(t)) return t;
  }
  return Date.now();
};

export interface ParsedDonation { donation: DonationPublic; isTest: boolean }

/** null = payload tidak berisi donasi yang valid. */
export function parseSociabuzz(input: unknown): ParsedDonation | null {
  if (!isObj(input)) return null;
  // Beberapa pengirim membungkus isinya di "data" atau "payload".
  const o: Obj = isObj(input.data) ? input.data : isObj(input.payload) ? input.payload : input;

  const currency = String(pick(o, ['currency']) ?? 'IDR').toUpperCase();
  const settledCur = String(pick(o, ['currency_settled']) ?? '').toUpperCase();
  let amount = num(pick(o, ['amount', 'nominal', 'total']));
  if (currency !== 'IDR' && settledCur === 'IDR') amount = num(pick(o, ['amount_settled'])) || amount;
  amount = Math.round(amount);
  if (amount <= 0) return null;

  const name = clean(pick(o, ['supporter', 'supporter_name', 'donator_name', 'donor_name', 'name']), 40) || 'Anonim';
  const message = clean(pick(o, ['message', 'note', 'comment', 'pesan']), 300);
  const ts = toTs(pick(o, ['created_at', 'createdAt', 'timestamp', 'date']));
  const rawId = String(pick(o, ['id', 'transaction_id', 'order_id']) ?? '');

  // Test Notifikasi memakai id yang sama; sidik jari isi donasi dipakai sebagai id unik.
  const id = createHash('sha256').update([rawId, name, amount, message, ts].join('|')).digest('hex').slice(0, 32);
  const isTest = /test\s*notifikasi|this is a test/i.test(message);

  return { donation: { id, name, amount, message, ts }, isTest };
}

/** Bandingkan token tanpa membocorkan panjang/isi lewat waktu respons. */
export function tokenMatches(given: string, expected: string): boolean {
  if (!given || !expected) return false;
  const a = createHash('sha256').update(given).digest();
  const b = createHash('sha256').update(expected).digest();
  return timingSafeEqual(a, b);
}
