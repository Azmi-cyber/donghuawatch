'use client';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { prefetchHref } from '@/lib/api';
import type { Item } from '@/lib/types';
import { cn, imageUrl, PLACEHOLDER_URI } from '@/lib/utils';

export default function DonghuaCard({ item, meta, className }: { item: Item; meta?: string; className?: string }) {
  return (
    <Link
      href={item.href}
      onMouseEnter={() => prefetchHref(item.href)}
      onTouchStart={() => prefetchHref(item.href)}
      className={cn(
        'group block overflow-hidden rounded-2xl border border-line bg-surface shadow-wp-sm transition duration-200',
        'hover:-translate-y-1 hover:border-gold/50 hover:shadow-wp-lg',
        className,
      )}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(item.poster)}
          alt={item.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => { if (e.currentTarget.src !== PLACEHOLDER_URI) e.currentTarget.src = PLACEHOLDER_URI; }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-80 transition group-hover:opacity-100" />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          {item.episode && <span className="badge shadow-wp-sm">{item.episode}</span>}
        </div>
        {item.status && (
          <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-bold leading-5 text-ink backdrop-blur-sm">
            {item.status}
          </span>
        )}
        <span className="absolute bottom-2 right-2 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-gold text-bg opacity-0 shadow-glow transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <Play size={16} fill="currentColor" />
        </span>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-ink transition group-hover:text-gold">{item.title}</h3>
        {(meta || item.time) && <p className="mt-1 text-xs text-muted">{meta ?? item.time}</p>}
      </div>
    </Link>
  );
}
