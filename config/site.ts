import { siteUrl } from './paths';
import { profile } from './profile';
import type { Metadata } from 'next';

export const site = {
  title: profile.name + ' — Personal Digital Space',
  description:
    profile.tagline +
    ' An independent collection of interactive studies, experiments and notes on code, systems, and perception.',
  url: siteUrl,
  locale: 'en_US',
};

export function pageMeta(
  title: string,
  description: string,
  path: string,
  image = '/art/wave-field-wide.webp',
  article = false,
): Metadata {
  const full = path === '/' ? site.title : title + ' — ' + profile.name;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: site.url + path, types: { 'application/rss+xml': site.url + '/feed.xml' } },
    openGraph: {
      title: full,
      description,
      url: site.url + path,
      siteName: site.title,
      locale: site.locale,
      images: [{ url: site.url + image, alt: title + ' — ' + profile.name }],
      type: article ? 'article' : 'website',
    },
    twitter: { card: 'summary_large_image', title: full, description, images: [site.url + image] },
  };
}
