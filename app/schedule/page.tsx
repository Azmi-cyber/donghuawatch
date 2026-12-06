import type { Metadata } from 'next';
import ScheduleView from '@/components/ScheduleView';

export const metadata: Metadata = {
  title: 'Jadwal Rilis Donghua Sub Indo Per Hari',
  description: 'Jadwal tayang donghua subtitle Indonesia per hari, dari Senin sampai Minggu, supaya tidak ketinggalan episode terbaru.',
  alternates: { canonical: '/schedule' },
};

export default function Page() {
  return <ScheduleView />;
}
