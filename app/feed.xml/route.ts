import { site } from '@/config/site';
import { notes, notePath } from '@/content/notes';

export const dynamic = 'force-static';
function escapeXML(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
export function GET() {
  const items = notes
    .map((n) => {
      const url = escapeXML(site.url + notePath(n));
      return (
        '<item><title>' +
        escapeXML(n.title) +
        '</title><link>' +
        url +
        '</link><guid>' +
        url +
        '</guid><description>' +
        escapeXML(n.excerpt) +
        '</description><pubDate>' +
        new Date(n.date + 'T00:00:00Z').toUTCString() +
        '</pubDate></item>'
      );
    })
    .join('');
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>' +
    escapeXML(site.title) +
    '</title><description>' +
    escapeXML(site.description) +
    '</description><link>' +
    escapeXML(site.url) +
    '/notes/</link>' +
    items +
    '</channel></rss>';
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
