import type { Metadata } from 'next';
import DetailView from '@/components/DetailView';
import JsonLd from '@/components/JsonLd';
import { humanize } from '@/lib/utils';
import { abs, breadcrumbLd, clip, encSlug, getDetailForSeo, plain, posterPath } from '@/lib/seo';
import { SITE_NAME } from '@/lib/site';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = `/donghua/${encSlug(params.slug)}`;
  const d = await getDetailForSeo(params.slug);

  if (!d) {
    const t = humanize(params.slug);
    return {
      title: `Nonton ${t} Subtitle Indonesia`,
      description: `Nonton ${t} subtitle Indonesia lengkap dengan daftar episode, sinopsis, dan link download di ${SITE_NAME}.`,
      alternates: { canonical: path },
    };
  }

  const title = `Nonton ${plain(d.title)} Subtitle Indonesia`;
  const genres = d.genres.map((g) => g.name).slice(0, 3).join(', ');
  const base = d.synopsis
    ? clip(d.synopsis, 120)
    : `Sinopsis dan daftar episode ${plain(d.title)}${genres ? ` (${genres})` : ''}.`;
  const description = `${base} Nonton ${plain(d.title)} sub indo di ${SITE_NAME}.`.slice(0, 200);
  const img = posterPath(d.poster);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'video.tv_show',
      locale: 'id_ID',
      siteName: SITE_NAME,
      title,
      description,
      url: abs(path),
      images: img ? [{ url: img, alt: plain(d.title) }] : ['/og-default.png'],
    },
    twitter: { card: 'summary_large_image', title, description, images: img ? [img] : ['/og-default.png'] },
  };
}

export default async function Page({ params }: Props) {
  const d = await getDetailForSeo(params.slug);
  const path = `/donghua/${encSlug(params.slug)}`;
  const img = d ? posterPath(d.poster) : undefined;

  const ld = d
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'TVSeries',
          name: plain(d.title),
          alternateName: d.altTitle ? plain(d.altTitle) : undefined,
          description: d.synopsis ? clip(d.synopsis, 300) : undefined,
          url: abs(path),
          image: img ? abs(img) : undefined,
          genre: d.genres.map((g) => g.name),
          inLanguage: 'id-ID',
          numberOfEpisodes: d.episodes.length || undefined,
        },
        breadcrumbLd([
          { name: 'Beranda', path: '/' },
          { name: 'Donghua', path: '/ongoing' },
          { name: plain(d.title), path },
        ]),
      ]
    : null;

  return (
    <>
      {ld && <JsonLd data={ld} />}
      <DetailView slug={params.slug} />
    </>
  );
}
