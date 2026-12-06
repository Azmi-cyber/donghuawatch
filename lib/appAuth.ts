// Serah-terima login untuk aplikasi Android (WebView).
// Google melarang login di WebView, jadi login dilakukan di Chrome. Karena Chrome dan WebView tidak
// berbagi cookie, sesi dipindahkan dengan token sekali pakai (berlaku 2 menit) yang terikat PKCE:
//   1. Aplikasi membuat `verifier` acak, mengirim `challenge = base64url(sha256(verifier))` ke Chrome.
//   2. Setelah login, server menyimpan token + challenge dan membuka aplikasi lewat deep link.
//   3. Aplikasi menukar token + verifier di WebView. Aplikasi lain yang menyadap deep link
//      tidak punya verifier, jadi tokennya tidak berguna.
import { createHash, randomBytes, timingSafeEqual } from 'crypto';
import { persistent, redis } from './commentStore';

const TTL_SECONDS = 120;
const KEY = (t: string) => `dw:appauth:${t}`;

export interface HandoffUser { email: string; name: string; image: string }
interface Stored extends HandoffUser { challenge: string }

const g = globalThis as unknown as { __dwHandoff?: Map<string, { v: Stored; exp: number }> };
const mem = () => (g.__dwHandoff ??= new Map<string, { v: Stored; exp: number }>());

const B64URL_43 = /^[A-Za-z0-9_-]{43}$/;
export const isChallenge = (s: string) => B64URL_43.test(s);

const challengeOf = (verifier: string) => createHash('sha256').update(verifier).digest('base64url');

export async function createHandoff(user: HandoffUser, challenge: string): Promise<string> {
  if (!isChallenge(challenge)) throw new Error('challenge tidak valid');
  const token = randomBytes(32).toString('base64url');
  const value: Stored = { ...user, challenge };
  if (persistent) {
    await redis(['SET', KEY(token), JSON.stringify(value), 'EX', TTL_SECONDS]);
  } else {
    mem().set(token, { v: value, exp: Date.now() + TTL_SECONDS * 1000 });
  }
  return token;
}

/** Sekali pakai: token langsung dihapus walau verifier salah. */
export async function consumeHandoff(token: string, verifier: string): Promise<HandoffUser | null> {
  if (!B64URL_43.test(token) || !B64URL_43.test(verifier)) return null;

  let stored: Stored | null = null;
  if (persistent) {
    const raw = await redis(['GETDEL', KEY(token)]);
    if (raw) { try { stored = JSON.parse(raw) as Stored; } catch { stored = null; } }
  } else {
    const hit = mem().get(token);
    mem().delete(token);
    if (hit && hit.exp > Date.now()) stored = hit.v;
  }
  if (!stored) return null;

  const a = Buffer.from(challengeOf(verifier));
  const b = Buffer.from(stored.challenge);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return { email: stored.email, name: stored.name, image: stored.image };
}
