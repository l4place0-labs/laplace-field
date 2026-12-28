import { pageMeta } from '@/config/site';
import { experiments } from '@/content/explorations';
import PageIntro from '@/components/ui/PageIntro';
import { Experiment } from '@/components/sections/Experiments';
import { ContactBand } from '@/components/layout/Footer';

export const metadata = pageMeta(
  'Explorations',
  'Hands-on sketches in cellular automata, feedback and agent loops.',
  '/explorations/',
);
export default function Explorations() {
  return (
    <>
      <PageIntro title="Explorations" kicker="Working sketches">
        Small experiments with open questions. Change a rule, introduce a delay, or take a tool away.
      </PageIntro>
      <nav className="wrap lab-index" aria-label="Jump to an experiment">
        {experiments.map((e) => (
          <a href={'#' + e.id} key={e.id} className="under">
            {e.type}
          </a>
        ))}
      </nav>
      {experiments.map((e) => (
        <section id={e.id} className="wrap lab" key={e.id}>
          <div data-reveal>
            <p className="meta">{e.type}</p>
            <h2>{e.title}</h2>
            <p>{e.question}</p>
            <p>{e.body}</p>
          </div>
          <Experiment id={e.id} />
        </section>
      ))}
      <ContactBand />
    </>
  );
}
