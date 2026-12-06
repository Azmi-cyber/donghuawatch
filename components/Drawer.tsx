'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ArrowDownAZ, CalendarDays, Crown, Heart, History, Home, Tags, Tv, X } from 'lucide-react';
import { signIn, signOut, useSession } from 'next-auth/react';
import { LogOut } from 'lucide-react';
import Logo from './Logo';
import { GoogleIcon } from './UserMenu';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '/', label: 'Home', icon: Home, match: ['/'] },
  { href: '/ongoing', label: 'Donghua', icon: Tv, match: ['/ongoing', '/completed', '/latest', '/donghua', '/watch', '/season'] },
  { href: '/schedule', label: 'Schedule', icon: CalendarDays, match: ['/schedule'] },
  { href: '/riwayat', label: 'Riwayat', icon: History, match: ['/riwayat'] },
  { href: '/genre', label: 'Genre', icon: Tags, match: ['/genre'] },
  { href: '/az-list', label: 'A-Z List', icon: ArrowDownAZ, match: ['/az-list'] },
  { href: '/premium', label: 'Premium', icon: Crown, match: ['/premium'] },
  { href: '/support', label: 'Support', icon: Heart, match: ['/support'] },
];

export default function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => { onClose(); /* tutup saat navigasi */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  const isActive = (m: string[]) => m.some((x) => (x === '/' ? pathname === '/' : pathname.startsWith(x)));

  return (
    <div className={cn('fixed inset-0 z-[60]', !open && 'pointer-events-none')} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={cn('absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')}
      />
      <aside
        role="dialog"
        aria-label="Menu navigasi"
        className={cn(
          'glass absolute left-0 top-0 flex h-full w-[300px] max-w-[86vw] flex-col rounded-r-2xl border-r border-line shadow-wp-lg transition-transform duration-300 ease-out',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Logo />
          <button onClick={onClose} aria-label="Tutup menu" className="rounded-xl p-2 text-muted transition hover:bg-surface-3 hover:text-gold">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {ITEMS.map(({ href, label, icon: Icon, match }) => {
            const active = isActive(match);
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition duration-150',
                  active ? 'bg-gold/15 text-gold ring-1 ring-gold/30' : 'text-ink hover:bg-surface-3',
                  href === '/support' && !active && 'mt-2 border border-gold/30 bg-gold/5 text-gold hover:bg-gold/10',
                )}
              >
                <span className={cn('grid h-8 w-8 place-items-center rounded-lg', active ? 'bg-gold text-bg' : 'bg-surface-3 text-gold')}>
                  <Icon size={17} />
                </span>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-line p-3">
          {session?.user ? (
            <button onClick={() => signOut({ callbackUrl: '/' })} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition hover:bg-surface-3">
              <LogOut size={19} className="text-gold" />
              <span className="min-w-0"><span className="block truncate">Keluar</span><span className="block truncate text-xs font-normal text-muted">{session.user.email}</span></span>
            </button>
          ) : (
            <button data-no-ad onClick={() => signIn('google', { callbackUrl: window.location.href })} className="flex w-full items-center gap-3 rounded-xl border border-line px-3 py-3 text-sm font-semibold transition hover:border-gold hover:bg-gold/10">
              <GoogleIcon /> Masuk dengan Google
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
