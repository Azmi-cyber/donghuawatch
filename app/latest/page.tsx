import type { Metadata } from 'next';
import PagedGrid from '@/components/PagedGrid';

export const metadata: Metadata = {
  title: 'Donghua Terbaru Sub Indo - Episode Baru Hari Ini',
  description: 'Episode donghua subtitle Indonesia yang baru dirilis. Cek update terbaru dari donghua ongoing favoritmu.',
  alternates: { canonical: '/latest' },
};

export default function Page() {
  return <PagedGrid kind="latest" title="Update Terbaru" description="Episode donghua yang baru dirilis." />;
}
