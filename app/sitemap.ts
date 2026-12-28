import type { MetadataRoute } from 'next';
import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import { notes, notePath } from '@/content/notes';
import { projects, projectPath } from '@/content/projects';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map((n) => ({ url: site.url + n.href })),
    ...projects.map((p) => ({ url: site.url + projectPath(p) })),
    ...notes.map((n) => ({ url: site.url + notePath(n), lastModified: n.date })),
  ];
}
