import { pageMeta } from '@/config/site';
import { projects } from '@/content/projects';
import { ContactBand } from '@/components/layout/Footer';
import PageIntro from '@/components/ui/PageIntro';
import ProjectCard from '@/components/sections/ProjectCard';

export const metadata = pageMeta(
  'Projects',
  'Interactive works in generative drawing, geometry and dynamical systems.',
  '/projects/',
);

export default function Projects() {
  return (
    <>
      <PageIntro title="Projects" kicker="Project archive">
        Interactive studies in code, form, and motion. Each one opens into a working sketch.
      </PageIntro>
      <section className="wrap projects-archive" aria-label="Projects">
        {projects.map((project) => (
          <div key={project.id} data-reveal>
            <ProjectCard project={project} extended />
          </div>
        ))}
      </section>
      <ContactBand />
    </>
  );
}
