import type { Metadata } from 'next';
import WatchView from '@/components/WatchView';
import JsonLd from '@/components/JsonLd';
import { humanize } from '@/lib/utils';
import {
  abs, breadcrumbLd, clip, encSlug, episodeNumberOf, getEpisodeForSeo, plain, posterPath, seriesSlugFromEpisode,
} from '@/lib/seo';
import { SITE_NAME, subIndoTitle } from '@/lib/site';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = `/watch/${encSlug(params.slug)}`;
  const e = await getEpisodeForSeo(params.slug);

  if (!e) {
    const t = humanize(params.slug);
    return {
      title: `Nonton ${t} Subtitle Indonesia`,
      description: `Streaming dan download ${t} subtitle Indonesia di ${SITE_NAME}.`,
      alternates: { canonical: path },
    };
  }

  const name = plain(e.title);
  const title = `Nonton ${subIndoTitle(name)}`.replace(/\s+Subtitle Indonesia\s+Subtitle Indonesia/i, ' Subtitle Indonesia');
  const description = clip(
    `Streaming dan download ${name} subtitle Indonesia${e.seriesTitle ? ` dari donghua ${plain(e.seriesTitle)}` : ''}. Pilih server, kualitas 360p sampai 1080p, dan lanjut ke episode berikutnya di ${SITE_NAME}.`,
    200,
  );
  const img = posterPath(e.poster);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'video.episode',
      locale: 'id_ID',
      siteName: SITE_NAME,
      title,
      description,
      url: abs(path),
      images: img ? [{ url: img, alt: name }] : ['/og-default.png'],
    },
    twitter: { card: 'summary_large_image', title, description, images: img ? [img] : ['/og-default.png'] },
  };
}

export default async function Page({ params }: Props) {
  const e = await getEpisodeForSeo(params.slug);
  const path = `/watch/${encSlug(params.slug)}`;
  const seriesSlug = e ? e.seriesSlug || seriesSlugFromEpisode(params.slug) : '';
  const seriesPath = seriesSlug ? `/donghua/${encSlug(seriesSlug)}` : '';

  const ld = e
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'TVEpisode',
          name: plain(e.title),
          episodeNumber: episodeNumberOf(e.title),
          url: abs(path),
          inLanguage: 'id-ID',
          partOfSeries: e.seriesTitle
            ? { '@type': 'TVSeries', name: plain(e.seriesTitle), url: seriesPath ? abs(seriesPath) : undefined }
            : undefined,
        },
        breadcrumbLd([
          { name: 'Beranda', path: '/' },
          ...(e.seriesTitle && seriesPath ? [{ name: plain(e.seriesTitle), path: seriesPath }] : []),
          { name: plain(e.title), path },
        ]),
      ]
    : null;

  return (
    <>
      {ld && <JsonLd data={ld} />}
      <WatchView slug={params.slug} />
    </>
  );
}
