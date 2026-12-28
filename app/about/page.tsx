import { publicPath } from '@/config/paths';
import { pageMeta } from '@/config/site';
import { profile } from '@/config/profile';
import { ContactBand } from '@/components/layout/Footer';
import Fields from '@/components/sections/Fields';
import { Spark } from '@/components/ui/Mark';
import { SiteLink } from '@/components/ui/SiteLink';

export const metadata = pageMeta('About', profile.introduction, '/about/', '/art/orbit-loom-print.webp');

export default function About() {
  return (
    <>
      <article className="about wrap">
        <div>
          <div className="eyebrow">
            <Spark />
            About
          </div>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.introduction}</p>
          <p>{profile.description}</p>
        </div>
        <figure>
          <img
            src={publicPath('/art/orbit-loom-print.webp')}
            width="1200"
            height="900"
            alt="A ring of interlaced ellipses encircling a single red point"
          />
          <figcaption className="meta">
            <SiteLink href="/projects/orbit-loom/">Orbit Loom</SiteLink> / Generative self-portrait
          </figcaption>
        </figure>
      </article>
      <section className="wrap split section-pad approach">
        <h2>How I work</h2>
        <div data-reveal>
          <p>
            I start with a small question. Where does a feedback loop go wrong? How much can an agent
            learn from one tool call? How few points does it take to suggest a moving surface?
          </p>
          <p>
            Then I build the smallest model that lets me change one thing at a time. Writing down where it
            breaks is as useful as getting it to run.
          </p>
          <SiteLink className="under" href="/explorations/">
            Browse experiments
          </SiteLink>
        </div>
      </section>
      <Fields />
      <ContactBand />
    </>
  );
}
