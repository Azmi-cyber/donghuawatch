import type { Metadata } from 'next';
import SupportView from '@/components/SupportView';

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Dukung DonghuaWatch lewat SociaBuzz. Donasi kalian membantu biaya server, dan pesan dari para supporter tampil di halaman ini.',
  alternates: { canonical: '/support' },
};

export default function Page() {
  return <SupportView />;
}
