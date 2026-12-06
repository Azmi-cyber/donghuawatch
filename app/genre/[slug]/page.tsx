import type { Metadata } from 'next';
import PagedGrid from '@/components/PagedGrid';
import { humanize } from '@/lib/utils';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const name = humanize(params.slug);
  return {
    title: `Donghua ${name} Sub Indo - Daftar Donghua Genre ${name}`,
    description: `Daftar donghua genre ${name} subtitle Indonesia terbaru dan terlengkap. Temukan donghua ${name} favoritmu di DonghuaWatch.`,
    alternates: { canonical: `/genre/${params.slug}` },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <PagedGrid kind="genre" arg={params.slug} />;
}
