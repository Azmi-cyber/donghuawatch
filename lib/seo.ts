import { cache } from 'react';
import { parseDetail, parseEpisodePage, seriesSlugFromEpisode } from './parse';
import { abs, clip, encSlug, episodeNumber, plain, posterPath, subIndoTitle } from './site';
import type { Detail, EpisodePage } from './types';
import { upstreamJson } from './upstream';

// Dipakai di server (generateMetadata + JSON-LD). Timeout pendek supaya halaman tidak
// menunggu lama kalau API sumber lambat; kalau gagal, metadata jatuh ke versi berbasis slug.
const META_TIMEOUT = 2500;

export const getDetailForSeo = cache(async (slug: string): Promise<Detail | null> => {
  try {
    const d = parseDetail(await upstreamJson(`donghua/detail/${encSlug(slug)}`, META_TIMEOUT));
    return d.title ? d : null;
  } catch {
    return null;
  }
});

export const getEpisodeForSeo = cache(async (slug: string): Promise<EpisodePage | null> => {
  try {
    const e = parseEpisodePage(await upstreamJson(`donghua/episode/${encSlug(slug)}`, META_TIMEOUT));
    return e.title ? e : null;
  } catch {
    return null;
  }
});

export { abs, clip, encSlug, plain, posterPath, seriesSlugFromEpisode, subIndoTitle };
export const episodeNumberOf = episodeNumber;

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}
