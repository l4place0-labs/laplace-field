import { notFound } from 'next/navigation';
import { notePath, notes, readingTime } from '@/content/notes';
import { pageMeta } from '@/config/site';
import { profile } from '@/config/profile';
import { SiteLink } from '@/components/ui/SiteLink';
import { Copy } from '@/components/ui/Copy';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  if (!n) notFound();
  return pageMeta(n.title, n.excerpt, notePath(n), undefined, true);
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  if (!n) notFound();
  const next = notes[(notes.indexOf(n) + 1) % notes.length];
  return (
    <>
      <div className="read-progress" aria-hidden="true" />
      <article className="reading wrap">
        <header className="work-intro">
          <div className="meta">
            <SiteLink href="/notes/">Notes</SiteLink> / {n.category}
          </div>
          <h1>{n.title}</h1>
          <p>{n.excerpt}</p>
          <div className="byline meta">
            <span>{profile.name}</span>
            <time dateTime={n.date}>
              {new Date(n.date + 'T00:00:00Z').toLocaleDateString('en-GB', {
                dateStyle: 'long',
                timeZone: 'UTC',
              })}
            </time>
            <span>{readingTime(n)}</span>
          </div>
        </header>
        <div className="prose">
          {n.sections.map(([title, ...paragraphs]) => (
            <section key={title}>
              <h2>{title}</h2>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <div className="article-actions">
            <SiteLink href={n.related[1]} className="under">
              {n.related[0]}
            </SiteLink>
            <Copy label="Copy link" />
          </div>
        </div>
        <div className="read-next">
          <span className="meta">Next note</span>
          <SiteLink href={notePath(next)}>{next.title}</SiteLink>
        </div>
      </article>
    </>
  );
}
