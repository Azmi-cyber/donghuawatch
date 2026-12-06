'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Heart, Menu, Search } from 'lucide-react';
import Logo from './Logo';
import Drawer from './Drawer';
import UserMenu from './UserMenu';
import { useSearchState } from '@/lib/hooks';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/ongoing', label: 'Ongoing' },
  { href: '/completed', label: 'Completed' },
  { href: '/latest', label: 'Latest' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/genre', label: 'Genre' },
  { href: '/premium', label: 'Premium' },
];

export default function Navbar() {
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { setOpen } = useSearchState();
  const close = useCallback(() => setDrawer(false), []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const supportActive = pathname.startsWith('/support');

  return (
    <>
      <header
        className={cn(
          'glass sticky top-0 z-50 border-b transition duration-200',
          scrolled ? 'border-line shadow-wp' : 'border-transparent',
        )}
      >
        <div className="container-x flex h-16 items-center gap-3">
          <button
            onClick={() => setDrawer(true)}
            aria-label="Buka menu"
            className="rounded-xl p-2.5 text-ink transition hover:bg-surface-3 hover:text-gold"
          >
            <Menu size={22} />
          </button>
          <Logo />
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const active = l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-sm font-semibold transition duration-150',
                    active ? 'bg-gold text-bg shadow-wp-sm' : 'text-muted hover:bg-surface-3 hover:text-ink',
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
            <Link
              href="/support"
              data-no-ad
              className={cn(
                'hidden items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold transition duration-150 sm:inline-flex',
                supportActive
                  ? 'border-gold bg-gold text-bg'
                  : 'border-gold/40 text-gold hover:border-gold hover:bg-gold/10',
              )}
            >
              <Heart size={15} className={supportActive ? '' : 'fill-gold/30'} /> Support
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Cari donghua"
              className="rounded-xl p-2.5 text-ink transition hover:bg-surface-3 hover:text-gold"
            >
              <Search size={21} />
            </button>
            <UserMenu />
          </div>
        </div>
      </header>
      <Drawer open={drawer} onClose={close} />
    </>
  );
}
