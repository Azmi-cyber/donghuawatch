import { NextResponse } from 'next/server';
import { donationsPersistent, getDonationStats, listTopDonations } from '@/lib/donationStore';

// Daftar donasi publik, diurutkan dari nominal tertinggi ke terendah.
// Email donatur tidak pernah disimpan maupun dikirim ke sini.
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    const [donations, stats] = await Promise.all([listTopDonations(), getDonationStats()]);
    return NextResponse.json(
      { donations, stats, persistent: donationsPersistent },
      { headers: { 'cache-control': 'public, s-maxage=15, stale-while-revalidate=60' } },
    );
  } catch {
    return NextResponse.json(
      { error: 'store_error', message: 'Daftar donasi tidak dapat dimuat.' },
      { status: 502, headers: { 'cache-control': 'no-store' } },
    );
  }
}
