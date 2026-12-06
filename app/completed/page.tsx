import type { Metadata } from 'next';
import PagedGrid from '@/components/PagedGrid';

export const metadata: Metadata = {
  title: 'Donghua Completed Sub Indo - Donghua Tamat untuk Maraton',
  description: 'Daftar donghua completed subtitle Indonesia yang sudah tamat, cocok untuk maraton. Cari judul, genre, dan tahun rilis favoritmu.',
  alternates: { canonical: '/completed' },
};

export default function Page() {
  return <PagedGrid kind="completed" title="Donghua Completed" description="Donghua yang sudah tamat dan bisa ditonton maraton." />;
}
