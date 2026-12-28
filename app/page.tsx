import { pageMeta, site } from '@/config/site';
import { profile } from '@/config/profile';
import { projects } from '@/content/projects';
import { notes } from '@/content/notes';
import Hero from '@/components/sections/Hero';
import Fields from '@/components/sections/Fields';
import Gallery from '@/components/sections/Gallery';
import ProjectCard from '@/components/sections/ProjectCard';
import { NoteList } from '@/components/sections/NoteList';
import { ContactBand } from '@/components/layout/Footer';
import { SiteLink } from '@/components/ui/SiteLink';
import { Spark } from '@/components/ui/Mark';

export const metadata = pageMeta(site.title, site.description, '/');

export default function Home() {
  return (
    <>
      <Hero />
      <section id="introduction" className="wrap split intro section-pad">
        <h2 className="eyebrow" data-reveal>
          <Spark />
          Introduction
        </h2>
        <div data-reveal>
          <p>{profile.introduction}</p>
          <SiteLink className="under" href="/about/">
            More about me
          </SiteLink>
        </div>
      </section>
      <Gallery>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Gallery>
      <Fields />
      <section className="wrap recent section-pad">
        <div className="section-head" data-reveal>
          <h2>Recent notes</h2>
          <SiteLink href="/notes/" className="under">
            All notes
          </SiteLink>
        </div>
        <div data-reveal>
          <NoteList entries={notes.slice(0, 3)} />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
