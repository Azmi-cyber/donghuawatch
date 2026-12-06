import type { Metadata } from 'next';
import PagedGrid from '@/components/PagedGrid';
import AzLetters from '@/components/AzLetters';

export const metadata: Metadata = {
  title: 'Daftar Donghua A-Z Sub Indo',
  description: 'Daftar donghua subtitle Indonesia berdasarkan huruf awal judul, dari A sampai Z.',
  alternates: { canonical: '/az-list' },
};

export default function Page() {
  return <PagedGrid kind="az" title="A-Z List" header={<AzLetters />} />;
}
