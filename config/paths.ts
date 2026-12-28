// Next.js prefixes <Link> and router.push. Native media and feed links need the same base path.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
export const basePath = new URL(siteUrl).pathname.replace(/\/+$/, '');

export function publicPath(path: string) {
  return basePath + path;
}
