'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Crown, Heart, MousePointerClick } from 'lucide-react';
import { usePremium } from '@/lib/usePremium';
import { AD_CLICK_URL, AD_POPUP_INTERVAL_MS, SUPPORT_URL } from '@/lib/support';

const STORAGE_KEY = 'dw:adpopup-last';
const CHECK_EVERY_MS = 5000;
// Halaman yang tidak memunculkan popup.
const EXEMPT_PATHS = ['/premium', '/admin', '/support', '/privacy', '/terms', '/app-login'];

const readLast = (): number => {
  try { return Number(localStorage.getItem(STORAGE_KEY)) || 0; } catch { return 0; }
};
const writeLast = (ts: number) => {
  try { localStorage.setItem(STORAGE_KEY, String(ts)); } catch { /* mode privat: abaikan */ }
};

/**
 * Popup wajib: setiap 20 menit pengunjung harus menekan tombol yang membuka iklan.
 * Tidak ada tombol tutup. Akun Premium tidak melihatnya.
 * Waktu terakhir disimpan di localStorage sehingga dipakai bersama antar tab.
 */
export default function AdPopup() {
  const { ready, premium } = usePremium();
  const pathname = usePathname() ?? '';
  const [show, setShow] = useState(false);

  const exempt = EXEMPT_PATHS.some((p) => pathname.startsWith(p));
  const active = ready && !premium;

  // Kunjungan pertama: mulai hitung 20 menit dari sekarang.
  useEffect(() => {
    if (!active) return;
    if (!readLast()) writeLast(Date.now());
  }, [active]);

  // Cek berkala; hanya saat tab terlihat.
  useEffect(() => {
    if (!active || exempt) { setShow(false); return; }
    const check = () => {
      if (document.visibilityState !== 'visible') return;
      const last = readLast();
      if (!last) { writeLast(Date.now()); return; }
      if (Date.now() - last >= AD_POPUP_INTERVAL_MS) setShow(true);
    };
    check();
    const id = setInterval(check, CHECK_EVERY_MS);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', check); };
  }, [active, exempt]);

  // Kunci scroll selama popup tampil.
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [show]);

  const openAd = useCallback(() => {
    writeLast(Date.now());
    setShow(false);
    window.open(AD_CLICK_URL, '_blank', 'noopener,noreferrer');
  }, []);

  if (!show) return null;

  return (
    <div
      data-no-ad
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="adpop-title"
      aria-describedby="adpop-desc"
      className="fixed inset-0 z-[150] grid animate-fade-in place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
    >
      <div className="relative w-full max-w-md animate-pop overflow-hidden rounded-2xl border border-gold/40 bg-surface p-6 text-center shadow-wp-lg sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative">
          <div className="mx-auto grid h-16 w-16 animate-float place-items-center rounded-2xl bg-gradient-to-br from-gold-light to-gold-dark text-bg shadow-glow">
            <Heart size={30} fill="currentColor" />
          </div>
          <h2 id="adpop-title" className="mt-5 font-heading text-xl font-extrabold sm:text-2xl">
            Mohon support nya ya
          </h2>
          <p id="adpop-desc" className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Maaf, tanpa klik kalian kami tidak akan bisa membiayai server kami. Tekan tombol di bawah
            untuk membuka iklan, lalu lanjut nonton. Terima kasih sudah mendukung DonghuaWatch.
          </p>

          <button onClick={openAd} autoFocus className="btn-primary mt-6 w-full !py-3.5 text-base">
            <MousePointerClick size={20} /> Buka Iklan &amp; Lanjut Nonton
          </button>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold">
            <Link href="/premium" className="inline-flex items-center gap-1.5 text-muted transition hover:text-gold">
              <Crown size={14} /> Bebas iklan dengan Premium
            </Link>
            <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted transition hover:text-gold">
              <Heart size={14} /> Donasi via SociaBuzz
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
