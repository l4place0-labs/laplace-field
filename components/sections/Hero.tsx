'use client';

import { Fragment, useState } from 'react';
import { profile } from '@/config/profile';
import { projects } from '@/content/projects';
import Artwork, { usePlayback } from '@/components/art/Artwork';
import { Cycle, PlayPause } from '@/components/ui/Controls';
import { Spark } from '@/components/ui/Mark';

export default function Hero() {
  const [index, setIndex] = useState(0);
  const playback = usePlayback();
  const current = projects[index];
  const rotate = (step: number) => setIndex((i) => (i + step + projects.length) % projects.length);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <section className="hero" aria-labelledby="identity">
      <div className="landscape">
        <Artwork
          key={current.id}
          art={current.id}
          caption={current.alt}
          playing={playback.playing}
          speed={1}
          amplitude={1}
        />
      </div>
      <div className="wrap hero-center">
        <div className="roles">
          <Spark className="spark" />
          {profile.roles.map((role, i) => (
            <Fragment key={role}>
              {i > 0 && <span aria-hidden="true">/</span>}
              {role}
            </Fragment>
          ))}
        </div>
        <h1 id="identity">{profile.name}</h1>
        <p>{profile.tagline}</p>
      </div>
      <div className="wrap hero-base">
        <a href="#introduction" className="scroll-label" aria-label="Scroll to explore">
          <svg
            viewBox="0 0 22 30"
            fill="none"
            width="21"
            height="29"
            stroke="currentColor"
            strokeWidth="1.55"
            aria-hidden="true"
          >
            <rect x="2" y="1.5" width="18" height="27" rx="9" />
            <path className="scroll-wheel" d="M11 8v5" strokeLinecap="round" />
          </svg>
          <span>Scroll to explore</span>
        </a>
        <div className="art-controls">
          <PlayPause {...playback} />
          <div className="art-id" aria-live="polite" aria-atomic="true">
            <span className="art-name" key={current.id}>
              <span className="sr-only">{current.name}</span>
              <span aria-hidden="true">
                {Array.from(current.name, (letter, i) => (
                  <span key={i} style={{ animationDelay: i * 17 + 'ms' }}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
            <span className="counter">
              <b>{pad(index + 1)}</b>
              <i>/</i>
              {pad(projects.length)}
            </span>
          </div>
          <Cycle previous={() => rotate(-1)} next={() => rotate(1)} noun="artwork" />
        </div>
      </div>
    </section>
  );
}
