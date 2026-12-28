'use client';

import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { evolve, feedback, plan } from '@/lib/experiments';
import { SiteLink } from '@/components/ui/SiteLink';

function Reset({ onClick }: { onClick: () => void }) {
  return (
    <button className="circle" title="Reset" aria-label="Reset experiment" onClick={onClick}>
      <RotateCcw size={17} />
    </button>
  );
}
const initial = Array.from({ length: 13 }, (_, i) => (i === 6 ? 1 : 0));
function Cells() {
  const [rule, setRule] = useState(90);
  const [seed, setSeed] = useState(initial);
  const grid = useMemo(() => {
    const pad = Array(41).fill(0);
    return evolve([...pad, ...seed, ...pad], rule, 45);
  }, [rule, seed]);
  const path = grid
    .flatMap((row, y) => row.map((v, x) => (v ? 'M' + x + ' ' + y + 'h1v1h-1Z' : '')))
    .join('');
  return (
    <div className="bench">
      <svg
        className="cell-grid"
        viewBox="0 0 95 45"
        role="img"
        aria-label={'Rule ' + rule + ' after 44 generations'}
        shapeRendering="crispEdges"
      >
        <path d={path} fill="currentColor" />
      </svg>
      <div className="seed" role="group" aria-label="Starting cells">
        {seed.map((cell, i) => (
          <button
            key={i}
            aria-pressed={!!cell}
            aria-label={'Seed cell ' + (i + 1)}
            onClick={() => setSeed((s) => s.map((v, j) => (i === j ? (v === 1 ? 0 : 1) : v)))}
          />
        ))}
      </div>
      <div className="bench-actions">
        <label>
          Rule <output>{rule}</output>
          <input type="range" min="0" max="255" value={rule} onChange={(e) => setRule(+e.target.value)} />
        </label>
        <Reset
          onClick={() => {
            setRule(90);
            setSeed(initial);
          }}
        />
      </div>
    </div>
  );
}

function Feedback() {
  const [gain, setGain] = useState(0.4);
  const [delay, setDelay] = useState(3);
  const values = feedback(gain, delay);
  const span = Math.max(1.14, ...values.map((v) => Math.abs(1 - v)));
  const path = values
    .map((v, i) => (i ? 'L' : 'M') + i * 10 + ' ' + (136 + ((1 - v) * 112) / span))
    .join('');
  return (
    <div className="bench">
      <div className="plot">
        <svg
          viewBox="0 0 640 272"
          role="img"
          aria-label={'Controller output over 64 steps. Last value ' + values.at(-1)?.toFixed(2)}
        >
          <path d="M0 136H640" stroke="var(--dark-accent)" strokeDasharray="7 6" strokeWidth="1.5" />
          <path d={path} fill="none" stroke="currentColor" strokeWidth="3.25" strokeLinejoin="round" />
          <circle cx="640" cy={136 + ((1 - values.at(-1)!) * 112) / span} r="6" fill="var(--accent)" />
        </svg>
        <div className="meta flex justify-between">
          <span>Target 1.00</span>
          <span>Step 64 · {values.at(-1)!.toFixed(2)}</span>
        </div>
      </div>
      <div className="bench-actions">
        <label>
          Gain <output>{gain.toFixed(2)}</output>
          <input
            type="range"
            min=".05"
            max=".75"
            step=".05"
            value={gain}
            onChange={(e) => setGain(+e.target.value)}
          />
        </label>
        <label>
          Delay <output>{delay}</output>
          <input type="range" min="0" max="8" value={delay} onChange={(e) => setDelay(+e.target.value)} />
        </label>
        <Reset
          onClick={() => {
            setGain(0.4);
            setDelay(3);
          }}
        />
      </div>
    </div>
  );
}

function Agent() {
  const [search, setSearch] = useState(true);
  const [read, setRead] = useState(true);
  const [step, setStep] = useState(0);
  const log = plan(search, read);
  return (
    <div className="bench agent">
      <fieldset>
        <legend className="meta">Available tools</legend>
        <label>
          <input
            type="checkbox"
            checked={search}
            onChange={(e) => {
              setSearch(e.target.checked);
              setStep(0);
            }}
          />
          Search
        </label>
        <label>
          <input
            type="checkbox"
            checked={read}
            onChange={(e) => {
              setRead(e.target.checked);
              setStep(0);
            }}
          />
          Read
        </label>
      </fieldset>
      <ol aria-live="polite" aria-relevant="additions text">
        {log.slice(0, step + 1).map((entry) => (
          <li key={entry.action}>
            <strong>{entry.action}</strong>
            <span>{entry.result}</span>
          </li>
        ))}
      </ol>
      <div className="bench-actions">
        <button className="pill solid" onClick={() => setStep((i) => (log[i].done ? 0 : i + 1))}>
          {log[step].done ? 'Run again' : 'Next step'}
        </button>
        {log[step].done && (
          <SiteLink className="under" href="/notes/a-delay-in-the-loop/">
            Read the note
          </SiteLink>
        )}
        <Reset
          onClick={() => {
            setStep(0);
            setSearch(true);
            setRead(true);
          }}
        />
      </div>
    </div>
  );
}
export function Experiment({ id }: { id: 'cells' | 'feedback' | 'agent' }) {
  if (id === 'cells') return <Cells />;
  if (id === 'feedback') return <Feedback />;
  return <Agent />;
}
