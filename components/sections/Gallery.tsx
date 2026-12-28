'use client';

import { useEffect, useRef, useState } from 'react';
import { Cycle } from '@/components/ui/Controls';
import { SiteLink } from '@/components/ui/SiteLink';

export default function Gallery({ children }: { children: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState([true, false]);
  useEffect(() => {
    const el = row.current!;
    const update = () =>
      setEdges([el.scrollLeft <= 2, el.scrollLeft + el.clientWidth >= el.scrollWidth - 2]);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);
  const slide = (direction: number) => {
    const el = row.current!;
    if (el.children.length < 2) return;
    const step =
      el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    el.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  return (
    <section className="gallery section-pad" aria-label="Selected projects">
      <div className="wrap section-head" data-reveal>
        <h2>Selected projects</h2>
        <div className="flex items-center gap-8">
          <SiteLink href="/projects/" className="under">
            All projects
          </SiteLink>
          <Cycle
            previous={() => slide(-1)}
            next={() => slide(1)}
            noun="project"
            first={edges[0]}
            last={edges[1]}
          />
        </div>
      </div>
      <div className="gallery-row" ref={row}>
        {children}
      </div>
    </section>
  );
}
