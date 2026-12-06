import type { Metadata } from 'next';
import GenreView from '@/components/GenreView';

export const metadata: Metadata = {
  title: 'Genre Donghua Sub Indo - Aksi, Fantasi, Kultivasi, Romantis',
  description: 'Jelajahi donghua subtitle Indonesia berdasarkan genre dan tahun rilis.',
  alternates: { canonical: '/genre' },
};

export default function Page() {
  return <GenreView />;
}
