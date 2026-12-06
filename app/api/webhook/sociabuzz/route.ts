import { NextRequest, NextResponse } from 'next/server';
import { saveDonation } from '@/lib/donationStore';
import { parseSociabuzz, tokenMatches } from '@/lib/sociabuzz';

// Callback webhook SociaBuzz.
// URL untuk dipasang di SociaBuzz → Integrations → Webhook:
//   https://DOMAIN-KAMU/api/webhook/sociabuzz            (token lewat header sb-webhook-token)
//   https://DOMAIN-KAMU/api/webhook/sociabuzz?token=XXX  (kalau SociaBuzz tidak mengirim header)
// Token = nilai env SOCIABUZZ_WEBHOOK_TOKEN (salin dari dashboard SociaBuzz).

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { 'cache-control': 'no-store' } });

const expectedToken = () => (process.env.SOCIABUZZ_WEBHOOK_TOKEN ?? '').trim();

function givenToken(req: NextRequest): string {
  const h = req.headers;
  const bearer = (h.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  return (
    h.get('sb-webhook-token') ||
    h.get('x-sociabuzz-token') ||
    h.get('x-webhook-token') ||
    bearer ||
    req.nextUrl.searchParams.get('token') ||
    ''
  ).trim();
}

/** Buka URL ini di browser untuk memastikan endpoint webhook aktif. */
export async function GET() {
  return json({
    ok: true,
    service: 'DonghuaWatch SociaBuzz webhook',
    method: 'POST',
    tokenConfigured: Boolean(expectedToken()),
  });
}

export async function POST(req: NextRequest) {
  const expected = expectedToken();
  if (!expected) {
    // Tanpa token, siapa pun bisa memalsukan donasi di halaman publik. Tolak.
    return json({ ok: false, message: 'SOCIABUZZ_WEBHOOK_TOKEN belum diisi di server.' }, 503);
  }
  if (!tokenMatches(givenToken(req), expected)) {
    return json({ ok: false, message: 'Token tidak valid.' }, 401);
  }

  let body: unknown;
  const type = req.headers.get('content-type') ?? '';
  try {
    if (type.includes('application/json')) {
      body = await req.json();
    } else if (type.includes('form')) {
      body = Object.fromEntries((await req.formData()).entries());
    } else {
      const text = await req.text();
      body = text ? JSON.parse(text) : null;
    }
  } catch {
    return json({ ok: false, message: 'Body tidak valid.' }, 400);
  }

  const parsed = parseSociabuzz(body);
  if (!parsed) {
    // Dicatat agar format payload yang tidak dikenali bisa diperiksa di log server.
    console.warn('[sociabuzz] payload tidak dikenali:', JSON.stringify(body)?.slice(0, 500));
    return json({ ok: false, message: 'Payload tidak berisi donasi yang valid.' }, 422);
  }

  // Test Notifikasi dari dashboard SociaBuzz: diterima tetapi tidak ditampilkan di /support.
  if (parsed.isTest) return json({ ok: true, test: true, stored: false });

  try {
    const stored = await saveDonation(parsed.donation);
    return json({ ok: true, stored, duplicate: !stored });
  } catch (error) {
    console.error('[sociabuzz] gagal menyimpan donasi:', error);
    // 500 supaya SociaBuzz mencoba mengirim ulang.
    return json({ ok: false, message: 'Gagal menyimpan donasi.' }, 500);
  }
}
