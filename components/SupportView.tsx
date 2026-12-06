'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Crown, ExternalLink, Heart, MessageSquareHeart, RotateCw, Server, Sparkles, Trophy, Users, Wallet } from 'lucide-react';
import { formatRupiah, SUPPORT_URL, type DonationPublic } from '@/lib/support';
import { cn } from '@/lib/utils';
import EmptyState from './EmptyState';

interface Payload { donations: DonationPublic[]; stats: { count: number; sum: number }; persistent: boolean }

const PAGE = 10;
const REFRESH_MS = 60_000;

function timeAgo(ts: number): string {
  const s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (s < 60) return 'baru saja';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} menit lalu`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} jam lalu`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d} hari lalu`;
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

const RANK_STYLE = [
  'bg-gradient-to-br from-gold-light to-gold-dark text-bg shadow-glow',
  'bg-gradient-to-br from-slate-200 to-slate-400 text-bg',
  'bg-gradient-to-br from-orange-300 to-orange-600 text-bg',
];

function DonationRow({ d, rank }: { d: DonationPublic; rank: number }) {
  const top = rank <= 3;
  return (
    <li
      className={cn(
        'card flex gap-3 p-4 transition duration-200 sm:gap-4 sm:p-5',
        top && 'border-gold/40 bg-gradient-to-br from-gold/10 via-surface to-surface',
      )}
    >
      <div
        className={cn(
          'grid h-11 w-11 shrink-0 place-items-center rounded-xl font-heading text-base font-extrabold',
          top ? RANK_STYLE[rank - 1] : 'bg-surface-3 text-muted',
        )}
        aria-label={`Peringkat ${rank}`}
      >
        {top ? <Trophy size={20} /> : rank}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="truncate font-heading text-base font-bold">{d.name}</h3>
          <span className={cn('font-heading text-base font-extrabold sm:text-lg', top ? 'text-gradient-gold' : 'text-gold')}>
            {formatRupiah(d.amount)}
          </span>
        </div>
        {d.message ? (
          <p className="mt-1.5 whitespace-pre-line break-words text-sm leading-relaxed text-ink/90">{d.message}</p>
        ) : (
          <p className="mt-1.5 text-sm italic text-muted">Tanpa pesan.</p>
        )}
        <p className="mt-2 text-xs font-medium text-muted">{timeAgo(d.ts)}</p>
      </div>
    </li>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="card flex items-center gap-3 p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-muted">{label}</p>
        <p className="truncate font-heading text-lg font-extrabold">{value}</p>
      </div>
    </div>
  );
}

export default function SupportView() {
  const [data, setData] = useState<Payload | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [visible, setVisible] = useState(PAGE);

  const load = useCallback(async (silent = false) => {
    if (!silent) setState('loading');
    try {
      const r = await fetch('/api/donations', { cache: 'no-store' });
      if (!r.ok) throw new Error(String(r.status));
      setData((await r.json()) as Payload);
      setState('ready');
    } catch {
      // Refresh otomatis yang gagal tidak menimpa daftar yang sudah tampil.
      if (!silent) setState('error');
    }
  }, []);

  useEffect(() => {
    void load();
    const id = setInterval(() => void load(true), REFRESH_MS);
    return () => clearInterval(id);
  }, [load]);

  const list = data?.donations ?? [];
  const top = list[0]?.amount ?? 0;

  return (
    <div className="container-x max-w-4xl py-8 sm:py-12">
      {/* Hero */}
      <section className="card relative animate-slide-up overflow-hidden border-gold/30 p-6 text-center sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative">
          <div className="mx-auto grid h-16 w-16 animate-float place-items-center rounded-2xl bg-gradient-to-br from-gold-light to-gold-dark text-bg shadow-glow">
            <Heart size={30} fill="currentColor" />
          </div>
          <h1 className="mt-5 font-heading text-3xl font-extrabold sm:text-4xl">
            Dukung <span className="text-gradient-gold">DonghuaWatch</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            DonghuaWatch bisa dinikmati gratis. Dukungan kalian dipakai untuk biaya server dan domain, supaya situs tetap
            cepat dan terus diperbarui.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a data-no-ad href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full !py-3 text-base sm:w-auto">
              <Heart size={18} /> Support via SociaBuzz <ExternalLink size={15} />
            </a>
            <Link href="/premium" className="btn-secondary w-full !py-3 sm:w-auto">
              <Crown size={17} /> Lihat Premium
            </Link>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="mt-5 grid gap-3 sm:grid-cols-3" aria-label="Ringkasan donasi">
        <Stat icon={<Users size={22} />} label="Supporter" value={data ? String(data.stats.count) : '–'} />
        <Stat icon={<Wallet size={22} />} label="Total terkumpul" value={data ? formatRupiah(data.stats.sum) : '–'} />
        <Stat icon={<Sparkles size={22} />} label="Donasi tertinggi" value={data && top ? formatRupiah(top) : '–'} />
      </section>

      {/* Kegunaan dana */}
      <section className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { icon: <Server size={20} />, t: 'Server & domain', d: 'Menjaga situs tetap online dan cepat diakses.' },
          { icon: <Sparkles size={20} />, t: 'Fitur baru', d: 'Pengembangan dan perbaikan yang terus berjalan.' },
          { icon: <MessageSquareHeart size={20} />, t: 'Semangat admin', d: 'Setiap pesan kalian dibaca dan dihargai.' },
        ].map((x) => (
          <div key={x.t} className="card card-hover p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface-3 text-gold">{x.icon}</span>
            <h3 className="mt-3 font-heading text-sm font-bold">{x.t}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{x.d}</p>
          </div>
        ))}
      </section>

      {/* Daftar pesan: nominal tertinggi → terendah */}
      <section className="mt-10" aria-labelledby="supporters-title">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 id="supporters-title" className="flex items-center gap-3 font-heading text-xl font-extrabold">
              <span aria-hidden className="h-6 w-1.5 rounded-full bg-gradient-to-b from-gold-light to-gold-dark" />
              Pesan dari Supporter
            </h2>
            <p className="mt-1 pl-[18px] text-xs text-muted">Diurutkan dari donasi tertinggi ke terendah.</p>
          </div>
          <button onClick={() => void load()} disabled={state === 'loading'} aria-label="Muat ulang daftar" className="rounded-xl p-2.5 text-muted transition hover:bg-surface-3 hover:text-gold disabled:opacity-50">
            <RotateCw size={18} className={state === 'loading' ? 'animate-spin' : ''} />
          </button>
        </div>

        {state === 'loading' && !data ? (
          <ul className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <li key={i} className="skeleton h-24 rounded-2xl" />)}</ul>
        ) : state === 'error' && !data ? (
          <EmptyState
            title="Gagal memuat daftar"
            message="Terjadi kesalahan saat mengambil data donasi. Coba lagi sebentar lagi."
            action={<button onClick={() => void load()} className="btn-primary"><RotateCw size={16} /> Coba Lagi</button>}
          />
        ) : list.length === 0 ? (
          <EmptyState
            icon={<Heart size={34} />}
            title="Belum ada pesan"
            message="Jadilah supporter pertama. Donasi dan pesan kalian akan tampil di sini."
            action={<a data-no-ad href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="btn-primary"><Heart size={16} /> Support Sekarang</a>}
          />
        ) : (
          <>
            <ol className="space-y-3">
              {list.slice(0, visible).map((d, i) => <DonationRow key={d.id} d={d} rank={i + 1} />)}
            </ol>
            {visible < list.length && (
              <div className="mt-5 text-center">
                <button onClick={() => setVisible((v) => v + PAGE)} className="btn-secondary">
                  Tampilkan lebih banyak ({list.length - visible})
                </button>
              </div>
            )}
          </>
        )}
        <p className="mt-6 text-center text-xs text-muted">
          Donasi muncul otomatis setelah pembayaran terkonfirmasi di SociaBuzz. Alamat email supporter tidak ditampilkan.
        </p>
      </section>
    </div>
  );
}
