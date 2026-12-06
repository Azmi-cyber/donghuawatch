import type { Metadata } from 'next';
import PagedGrid from '@/components/PagedGrid';

export const metadata: Metadata = {
  title: 'Donghua Ongoing Sub Indo - Daftar Donghua yang Sedang Tayang',
  description: 'Daftar donghua ongoing subtitle Indonesia yang sedang tayang. Update episode terbaru setiap hari, lengkap dengan sinopsis dan genre.',
  alternates: { canonical: '/ongoing' },
};

export default function Page() {
  return <PagedGrid kind="ongoing" title="Donghua Ongoing" description="Donghua yang sedang tayang, update tiap episode baru." />;
}
