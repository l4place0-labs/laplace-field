import { publicPath } from '@/config/paths';
import { cover, projectPath, type Project } from '@/content/projects';
import { SiteLink } from '@/components/ui/SiteLink';

export default function ProjectCard({
  project,
  extended = false,
}: {
  project: Project;
  extended?: boolean;
}) {
  return (
    <SiteLink href={projectPath(project)} className="project-card">
      <div className="project-image">
        <div className="parallax">
          <img
            src={publicPath(cover(project))}
            alt={project.alt}
            loading="lazy"
            width="1200"
            height="900"
          />
        </div>
      </div>
      <div className="project-info">
        <p className="meta">{project.category}</p>
        {extended ? <h2>{project.name}</h2> : <h3>{project.name}</h3>}
        {extended && (
          <>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <span className="under">View project</span>
          </>
        )}
      </div>
    </SiteLink>
  );
}
