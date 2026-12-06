import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function SectionHeader({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-3 font-heading text-lg font-extrabold sm:text-xl">
        <span aria-hidden className="h-6 w-1.5 rounded-full bg-gradient-to-b from-gold-light to-gold-dark" />
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-0.5 rounded-full border border-line bg-surface-2/60 px-3 py-1 text-xs font-bold text-gold transition hover:border-gold/50 hover:bg-gold/10 sm:text-sm"
        >
          Lihat Semua <ChevronRight size={15} />
        </Link>
      )}
    </div>
  );
}
