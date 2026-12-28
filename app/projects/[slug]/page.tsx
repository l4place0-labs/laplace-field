import { notFound } from 'next/navigation';
import { cover, projects, projectPath } from '@/content/projects';
import { pageMeta } from '@/config/site';
import { Studio } from '@/components/sections/Studio';
import { SiteLink } from '@/components/ui/SiteLink';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((p) => p.id === slug);
  if (!p) notFound();
  return pageMeta(p.name, p.description, projectPath(p), cover(p));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();
  const other = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="wrap project-page">
      <header className="work-intro">
        <div className="meta">
          <SiteLink href="/projects/">Projects</SiteLink> / {project.category}
        </div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </header>
      <Studio project={project} />
      <div className="split section-pad work-body">
        <div>
          <div className="eyebrow">{project.status}</div>
          <div className="tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {project.url && (
            <a className="under" href={project.url}>
              Visit project
            </a>
          )}
        </div>
        <div data-reveal>
          <h2>{project.question}</h2>
          {project.process.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <div className="read-next">
        <span className="meta">Next project</span>
        <SiteLink href={projectPath(other)}>{other.name}</SiteLink>
      </div>
    </article>
  );
}
