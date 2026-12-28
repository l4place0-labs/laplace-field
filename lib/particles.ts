import { type Plot, randomStream, terrain } from './terrain.ts';

export type Artwork = 'wave-field' | 'orbit-loom' | 'phase-portrait';
export type View = 'wide' | 'portrait' | 'print';
export type Pointer = { x: number; y: number; force: number };

const tau = Math.PI * 2;
const { sin, cos, min, max } = Math;

function loom(plot: Plot, density: number) {
  const strands = Math.ceil(172 * density);
  // A ring of tilted ellipses, sampled in a rotating local coordinate frame.
  for (let j = 0; j < strands; j++) {
    const u = (j * tau) / strands;
    const angle = u * 1.5;
    const cx = cos(u),
      cy = sin(u);
    for (let i = 0; i < 1090 * density; i++) {
      const t = (i * tau) / (1090 * density);
      const r = 0.64 + cos(t) * 0.36 * cos(angle) - sin(t) * 0.22 * sin(angle);
      const z = cos(t) * 0.36 * sin(angle) + sin(t) * 0.22 * cos(angle);
      const x = r * cx,
        y = r * cy * 0.74 - z * 0.68;
      plot(0.91 * x + 0.41 * y, 0.91 * y - 0.41 * x, 1.45, 0.46 + z * 0.83, u / tau);
    }
  }
}

function attractor(plot: Plot, density: number) {
  // Iterate a two-dimensional map. Nearby points can travel very different paths.
  let x = 0.1,
    y = 0.1;
  const rand = randomStream(89);
  for (let i = 0; i < 310000 * density ** 2; i++) {
    const a = sin(1.4 * y) - cos(-2.3 * x);
    y = sin(2.4 * x) - cos(-2.1 * y);
    x = a;
    plot(x * 0.55, y * 0.55, 0.72 + rand(), 0.57, 0.5 + (x * y) / 5);
  }
}

const generators = { 'wave-field': terrain, 'orbit-loom': loom, 'phase-portrait': attractor };

export function framing(art: Artwork, view: View, w: number, h: number) {
  const portrait = view === 'portrait',
    print = view === 'print';
  const size = print
    ? min(w * 0.84, h * 1.08)
    : portrait
      ? min(w * 0.94, h * 0.48)
      : min(w * 0.468, h * 0.73);
  const cx = w * (print ? 0.5 : portrait ? 0.5 : 0.759);
  const cy = h * (print ? 0.5 : portrait ? 0.647 : 0.5);
  if (art !== 'wave-field') {
    const extent = size * (art === 'orbit-loom' ? 0.49 : 0.35);
    return {
      x: cx,
      y: cy,
      sx: extent,
      sy: extent,
      weight: size / 625,
      sun: [
        cx + size * (art === 'orbit-loom' ? 0 : 0.16),
        cy - size * (art === 'orbit-loom' ? 0 : 0.16),
        size * (art === 'orbit-loom' ? 0.088 : 0.205),
      ],
    };
  }
  if (print)
    return {
      x: -0.56 * w,
      y: -0.305 * h,
      sx: 1.73 * w,
      sy: 1.38 * h,
      weight: w / 860,
      sun: [w * 0.58, h * 0.32, min(w * 0.185, h * 0.28)],
    };
  if (portrait)
    return {
      x: -0.427 * w,
      y: 0.36 * h,
      sx: 1.46 * w,
      sy: 0.568 * h,
      weight: (w * 1.46 + h * 0.6) / 2080,
      sun: [w * 0.664, h * 0.547, min(w * 0.157, h * 0.084)],
    };
  return {
    x: 0,
    y: 0,
    sx: w,
    sy: h,
    weight: (w + h) / 2340,
    sun: [w * 0.755, h * 0.36, min(w * 0.084, h * 0.16)],
  };
}

// Typed arrays keep per-frame work allocation free. Reuse a table of small,
// subpixel circle masks instead of creating a Canvas path for every point.
const side = 4;
const masks = new Float32Array(16 * 64 * side * side);
for (let d = 0; d < 16; d++)
  for (let step = 0; step < 64; step++) {
    for (let k = 0; k < 16; k++) {
      const x = (k & 3) - 0.5 - ((step & 7) + 0.5) / 8;
      const y = (k >> 2) - 0.5 - ((step >> 3) + 0.5) / 8;
      masks[(d * 64 + step) * 16 + k] = min(1, max(0, (d + 1) * 0.11 + 0.5 - Math.hypot(x, y)));
    }
  }

export function createField(art: Artwork, view: View, w: number, h: number, density: number) {
  const frame = framing(art, view, w, h);
  const points = new Float32Array(325000 * 7);
  let n = 0;
  const wave = art === 'wave-field';
  generators[art]((u, v, d, a, z) => {
    const x = frame.x + u * frame.sx,
      y = frame.y + v * frame.sy;
    if (x < -w * 0.07 || x > w * 1.07 || y < -h * 0.08 || y > h * 1.08) return;
    const phase = wave ? 12 * u + z * 4.1 : z * tau * 3 + 2 * u;
    points[n++] = x;
    points[n++] = y;
    points[n++] = min(15, Math.floor((d * frame.weight) / (0.22 * density))) * 1024;
    points[n++] = a;
    points[n++] = sin(phase);
    points[n++] = cos(phase);
    points[n++] = sin(phase * 1.71 + v * 8);
  }, density);
  const pixels = new Uint8ClampedArray(w * h * 4);
  const words = new Uint32Array(pixels.buffer);
  const radius = min(w, h) * 0.192;
  const distortion = (wave ? frame.sy : frame.sx) * 0.014;
  const offsets = Array.from({ length: 16 }, (_, i) => (i >> 2) * w * 4 + (i & 3) * 4);
  function draw(t: number, amplitude: number, pointer: Pointer, light = false) {
    words.fill(light ? 0x00f3f6f6 : 0x00101213);
    const dx = sin(t * 0.61) * distortion * 0.57 * amplitude;
    const dy = sin(t * 0.81) * distortion * amplitude;
    const dz = (1 - cos(t * 0.76)) * distortion * 0.47 * amplitude;
    const ripple = sin(t * 1.1) * distortion * 0.26 * amplitude;
    const px = pointer.x * w,
      py = pointer.y * h;
    const strength = pointer.force * amplitude;
    const inv = 1 / (radius * radius);
    for (let i = 0; i < n; i += 7) {
      let x = points[i] + points[i + 5] * dx;
      let y = points[i + 1] + points[i + 4] * dy + points[i + 5] * dz + points[i + 6] * ripple;
      if (strength > 0.001) {
        const ox = x - px,
          oy = y - py;
        const f = 1 - (ox * ox + oy * oy) * inv;
        if (f > 0) {
          const push = f * f * strength;
          x += push * ox * 0.25;
          y += push * (oy * 0.26 - distortion * (1.4 + 0.65 * points[i + 6]));
        }
      }
      if (x < 1 || x >= w - 2 || y < 1 || y >= h - 2) continue;
      const ix = x | 0,
        iy = y | 0;
      const start = ((iy - 1) * w + ix - 1) * 4 + 3;
      const mask = points[i + 2] + (((x * 8) & 7) + ((y * 8) & 7) * 8) * 16;
      const weight = points[i + 3];
      for (let k = 0; k < 16; k++) {
        const alpha = masks[mask + k];
        if (alpha > 0) {
          const p = start + offsets[k];
          pixels[p] += (255 - pixels[p]) * alpha * weight;
        }
      }
    }
    return pixels;
  }
  return { draw, pixels, sun: frame.sun };
}
