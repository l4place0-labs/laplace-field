'use client';

import { useRef, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import type { Project } from '@/content/projects';
import Artwork, { usePlayback } from '@/components/art/Artwork';
import { PlayPause } from '@/components/ui/Controls';

export function Studio({ project }: { project: Project }) {
  const playback = usePlayback();
  const [amplitude, setAmplitude] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [version, restart] = useState(0);
  const [error, setError] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);
  const save = () => {
    if (!canvas.current?.dataset.ready) {
      setError('The live frame is still being prepared. Try again in a moment.');
      return;
    }
    setError('');
    canvas.current.toBlob((blob) => {
      if (!blob) {
        setError('This browser could not encode the image.');
        return;
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = project.id + '.png';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    });
  };
  return (
    <section className="studio" aria-label="Interactive artwork">
      <Artwork
        key={version}
        art={project.id}
        caption={project.alt}
        output={canvas}
        speed={speed}
        amplitude={amplitude}
        playing={playback.playing}
        studio
      />
      <div className="studio-controls">
        <PlayPause {...playback} />
        <label>
          Amplitude{' '}
          <input
            type="range"
            min="0"
            max="3"
            step=".1"
            value={amplitude}
            onChange={(e) => setAmplitude(+e.target.value)}
          />
          <output>{amplitude.toFixed(1)}</output>
        </label>
        <label>
          Speed{' '}
          <input
            type="range"
            min=".2"
            max="3"
            step=".1"
            value={speed}
            onChange={(e) => setSpeed(+e.target.value)}
          />
          <output>{speed.toFixed(1)}×</output>
        </label>
        <button
          className="circle"
          onClick={() => {
            setSpeed(1);
            setAmplitude(1);
            setError('');
            restart((v) => v + 1);
          }}
          aria-label="Reset artwork"
          title="Reset"
        >
          <RotateCcw size={17} />
        </button>
        <button className="pill" onClick={save}>
          <Download size={16} />
          Save PNG
        </button>
      </div>
      <p role="status" className="meta">
        {error}
      </p>
    </section>
  );
}
