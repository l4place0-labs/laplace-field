// Generate the same static first frames used before the worker is ready.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { createField } from '../lib/particles.ts';
import { randomStream } from '../lib/terrain.ts';
const output = 'public/art';
mkdirSync(output, { recursive: true });
for (const id of ['wave-field', 'orbit-loom', 'phase-portrait']) {
  for (const [view, width, height] of [
    ['wide', 1920, 1200],
    ['portrait', 780, 1600],
    ['print', 1200, 900],
  ]) {
    const dark = view === 'print' && id === 'orbit-loom';
    const red = view === 'print' && id === 'phase-portrait';
    const field = createField(id, view, width, height, 1);
    const pixels = field.draw(0, 1, { x: 0, y: 0, force: 0 }, dark);
    const [x, y, r] = field.sun;
    const background = dark ? '#1c1c1b' : red ? '#ff5025' : '#f8f8f5';
    const paper = Buffer.from(
      `<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="${background}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${red ? '#f8f8f5' : '#ff4d20'}"/></svg>`,
    );
    const base = sharp(paper).composite([
      { input: Buffer.from(pixels.buffer), raw: { width, height, channels: 4 } },
    ]);
    await base.webp({ quality: view === 'print' ? 89 : 87 }).toFile(`${output}/${id}-${view}.webp`);
  }
}
const noise = randomStream(7);
await sharp(Buffer.from(Array.from({ length: 180 ** 2 }, () => noise() * 255)), {
  raw: { width: 180, height: 180, channels: 1 },
})
  .greyscale()
  .png()
  .toFile(output + '/paper.png');
