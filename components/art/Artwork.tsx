'use client';

import { publicPath } from '@/config/paths';

import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Artwork as ArtId } from '@/lib/particles';
import type { Command, Playback } from './renderer';

type Props = Playback & {
  art: ArtId;
  caption: string;
  studio?: boolean;
  output?: RefObject<HTMLCanvasElement | null>;
};

export function usePlayback() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return { playing, toggle: () => setPlaying((v) => !v) };
}

export default function Artwork({
  art,
  caption,
  studio = false,
  playing,
  speed,
  amplitude,
  output,
}: Props) {
  const internal = useRef<HTMLCanvasElement>(null);
  const canvas = output || internal;
  const channel = useRef<(cmd: Command) => void>(() => {});
  const latest = useRef<Playback>({ playing, speed, amplitude });
  useEffect(() => {
    latest.current = { playing, speed, amplitude };
    channel.current({ type: 'playback', value: latest.current });
  }, [playing, speed, amplitude]);

  useEffect(() => {
    const surface = canvas.current!;
    const layer = surface.parentElement!;
    const bounds = studio ? layer : layer.closest('section')!;
    let worker: Worker | undefined;
    let dispose: (() => void) | undefined;
    let closed = false,
      visible = true,
      hasFrame = false;
    let resizeTimer: ReturnType<typeof setTimeout>;
    const ready = () => {
      if (!hasFrame) {
        surface.dataset.ready = 'true';
        hasFrame = true;
      }
    };
    const visibility = () => channel.current({ type: 'visibility', active: visible && !document.hidden });
    const size = () => {
      const { clientWidth: width, clientHeight: height } = layer;
      if (!width || !height) return;
      const portrait = matchMedia(
        '(max-width: 700px) and (max-aspect-ratio: 4/3), (max-aspect-ratio: 4/5)',
      ).matches;
      const scale = Math.min(
        Math.max(1.28, window.devicePixelRatio),
        1840 / width,
        1640 / height,
        Math.sqrt(2100000 / (width * height)),
      );
      const density = (worker ? 1 : 0.62) * (portrait ? 0.59 : studio ? 0.78 : 0.9);
      channel.current({
        type: 'size',
        options: {
          art,
          view: studio ? 'print' : portrait ? 'portrait' : 'wide',
          w: Math.round(width * scale),
          h: Math.round(height * scale),
          density,
        },
      });
    };
    const sync = () => {
      channel.current({ type: 'playback', value: latest.current });
      visibility();
      size();
    };
    const useCanvas = async () => {
      const { createRenderer } = await import('./renderer');
      if (closed) return;
      const renderer = createRenderer(surface, ready);
      channel.current = renderer.dispatch;
      dispose = renderer.dispose;
      sync();
    };
    if (typeof OffscreenCanvas === 'function' && typeof Worker === 'function') {
      worker = new Worker(new URL('./field.worker.ts', import.meta.url));
      const context = surface.getContext('2d')!;
      worker.onmessage = ({ data }: MessageEvent<ImageBitmap>) => {
        if (surface.width !== data.width || surface.height !== data.height) {
          surface.width = data.width;
          surface.height = data.height;
        }
        context.drawImage(data, 0, 0);
        data.close();
        ready();
      };
      worker.onerror = () => {
        worker?.terminate();
        worker = undefined;
        void useCanvas();
      };
      channel.current = (cmd) => worker?.postMessage(cmd);
      sync();
    } else void useCanvas();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visibility();
    });
    observer.observe(layer);
    let first = true;
    const resize = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(size, 130);
    });
    resize.observe(layer);
    const move = (event: PointerEvent) => {
      if (!latest.current.playing || !visible) return;
      const rect = layer.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      channel.current({ type: 'pointer', value: { x, y, force: 1 } });
    };
    const leave = () => channel.current({ type: 'pointer', value: { x: 0.5, y: 0.5, force: 0 } });
    document.addEventListener('visibilitychange', visibility);
    bounds.addEventListener('pointermove', move);
    bounds.addEventListener('pointerdown', move);
    bounds.addEventListener('pointerleave', leave);
    bounds.addEventListener('pointercancel', leave);
    return () => {
      closed = true;
      worker?.terminate();
      dispose?.();
      channel.current = () => {};
      clearTimeout(resizeTimer);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      bounds.removeEventListener('pointermove', move);
      bounds.removeEventListener('pointerdown', move);
      bounds.removeEventListener('pointerleave', leave);
      bounds.removeEventListener('pointercancel', leave);
    };
  }, [art, studio, canvas]);
  const base = publicPath('/art/' + art);
  return (
    <div className={studio ? 'art art-studio' : 'art art-hero'} role="img" aria-label={caption}>
      <picture>
        {!studio && (
          <source
            media="(max-width: 700px) and (max-aspect-ratio: 4/3), (max-aspect-ratio: 4/5)"
            srcSet={base + '-portrait.webp'}
          />
        )}
        <img
          src={base + (studio ? '-print.webp' : '-wide.webp')}
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
