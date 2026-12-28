import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export function Cycle({
  previous,
  next,
  noun,
  first = false,
  last = false,
}: {
  previous: () => void;
  next: () => void;
  noun: string;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <div className="cycle flex items-center gap-2">
      <button
        className="circle"
        data-magnet
        onClick={previous}
        aria-label={'Previous ' + noun}
        disabled={first}
      >
        <ChevronLeft size={19} />
      </button>
      <button className="circle" data-magnet onClick={next} aria-label={'Next ' + noun} disabled={last}>
        <ChevronRight size={19} />
      </button>
    </div>
  );
}

export function PlayPause({ playing, toggle }: { playing: boolean; toggle: () => void }) {
  const Icon = playing ? Pause : Play;
  return (
    <button
      aria-label={playing ? 'Pause animation' : 'Play animation'}
      title={playing ? 'Pause' : 'Play'}
      onClick={toggle}
      className="circle play"
      data-magnet
    >
      <Icon size={14} strokeWidth={1.5} fill="currentColor" />
    </button>
  );
}
