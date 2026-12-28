import { createField, type Artwork, type View, type Pointer } from '@/lib/particles';

export type RenderOptions = { art: Artwork; view: View; w: number; h: number; density: number };
export type Playback = { playing: boolean; speed: number; amplitude: number };
export type Command =
  | { type: 'size'; options: RenderOptions }
  | { type: 'pointer'; value: Pointer }
  | { type: 'playback'; value: Playback }
  | { type: 'visibility'; active: boolean };

export function createRenderer(canvas: HTMLCanvasElement | OffscreenCanvas, present: () => void) {
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  let settings: Playback = { playing: false, speed: 1, amplitude: 1 };
  let field: ReturnType<typeof createField> | undefined;
  let image: ImageData;
  let active = true,
    dark = false,
    red = false;
  let clock = 0,
    last = 0,
    timer: ReturnType<typeof setTimeout> | undefined;
  const point = { x: 0.5, y: 0.5, force: 0 };
  let target = { ...point };

  function paint() {
    timer = undefined;
    if (!field || !active) return;
    const start = performance.now();
    if (settings.playing && last) clock += Math.min(100, start - last) * 0.001 * settings.speed;
    last = start;
    point.x += (target.x - point.x) * 0.22;
    point.y += (target.y - point.y) * 0.22;
    point.force += (target.force - point.force) * 0.23;
    field.draw(clock, settings.amplitude, point, dark);
    ctx.putImageData(image, 0, 0);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = red ? '#f8f8f5' : '#ff4d20';
    ctx.beginPath();
    const [x, y, r] = field.sun;
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dark ? '#1c1c1b' : red ? '#ff5025' : '#f8f8f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    present();
    // Keep a budget for input, and stop completely on hidden or paused views.
    if (settings.playing) {
      const cost = performance.now() - start;
      timer = setTimeout(paint, Math.max(10, 1000 / 26 - cost, cost * 0.4));
    }
  }
  function schedule() {
    if (active && timer === undefined && field) timer = setTimeout(paint, 0);
  }
  function dispatch(cmd: Command) {
    if (cmd.type === 'size') {
      const { art, view, w, h, density } = cmd.options;
      dark = view === 'print' && art === 'orbit-loom';
      red = view === 'print' && art === 'phase-portrait';
      canvas.width = w;
      canvas.height = h;
      field = createField(art, view, w, h, density);
      image = new ImageData(field.pixels, w, h);
    } else if (cmd.type === 'pointer') {
      if (!settings.playing) return;
      target = cmd.value;
    } else if (cmd.type === 'playback') {
      if (settings.playing !== cmd.value.playing) last = 0;
      settings = cmd.value;
      if (!settings.playing) target.force = 0;
    } else {
      active = cmd.active;
      last = 0;
    }
    schedule();
  }
  return {
    dispatch,
    dispose: () => {
      clearTimeout(timer);
      active = false;
      field = undefined;
    },
  };
}
