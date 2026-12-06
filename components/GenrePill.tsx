import Link from 'next/link';
import type { Genre } from '@/lib/types';

export default function GenrePill({ genre }: { genre: Genre }) {
  return (
    <Link
      href={`/genre/${genre.slug}`}
      className="inline-flex items-center rounded-full border border-line bg-surface-2/70 px-4 py-1.5 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-px hover:border-gold hover:bg-gold/10 hover:text-gold"
    >
      {genre.name}
    </Link>
  );
}
