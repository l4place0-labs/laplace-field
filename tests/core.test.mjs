import test from 'node:test';
import assert from 'node:assert/strict';
import { evolve, plan, feedback } from '../lib/experiments.ts';
import { createField, framing } from '../lib/particles.ts';
import { randomStream } from '../lib/terrain.ts';

test('Rule 90 computes left XOR right with periodic boundaries', () => {
  const seed = [1, 0, 0, 0, 0];
  const result = evolve(seed, 90, 3);
  assert.deepEqual(result, [
    [1, 0, 0, 0, 0],
    [0, 1, 0, 0, 1],
    [0, 0, 1, 1, 0],
  ]);
  assert.deepEqual(seed, [1, 0, 0, 0, 0]);
});
test('Constant rules and first iteration', () => {
  assert.deepEqual(evolve([1, 0, 1], 0, 2)[1], [0, 0, 0]);
  assert.deepEqual(evolve([1, 0, 1], 255, 2)[1], [1, 1, 1]);
});
test('The zero-delay trajectory matches the notebook example', () => {
  assert.deepEqual(feedback(0.5, 0, 3), [0, 0.5, 0.75, 0.875]);
  assert.ok(Math.max(...feedback(0.5, 2)) > 1);
  assert.ok(feedback(0.75, 8).every(Number.isFinite));
});
test('Unavailable tools cannot produce a supported claim', () => {
  for (const search of [true, false])
    for (const read of [true, false]) {
      const trace = plan(search, read);
      assert.ok(trace.at(-1).done);
      assert.equal(trace.at(-1).action.includes('Supported'), search && read);
      assert.equal(
        trace.some((s) => s.action === 'Read'),
        search && read,
      );
    }
});
test('Same seed produces the same stream', () => {
  const a = randomStream(41),
    b = randomStream(41);
  for (let i = 0; i < 20; i++) assert.equal(a(), b());
});
test('All views keep the sun within the composition', () => {
  for (const id of ['wave-field', 'orbit-loom', 'phase-portrait']) {
    for (const [view, w, h] of [
      ['wide', 1440, 900],
      ['portrait', 390, 844],
      ['print', 800, 600],
    ]) {
      const [x, y, r] = framing(id, view, w, h).sun;
      assert.ok(x > r && y > r && x + r < w && y + r < h);
    }
  }
});
test('Particle scenes respond to time and pointer, and can return to the initial frame', () => {
  const still = { x: 0.68, y: 0.65, force: 0 };
  for (const id of ['wave-field', 'orbit-loom', 'phase-portrait']) {
    const f = createField(id, 'wide', 640, 400, 0.42);
    const sample = Buffer.from(f.draw(0, 1, still));
    const changed = Buffer.from(f.draw(1, 1, still));
    assert.ok(!sample.equals(changed));
    assert.ok(!changed.equals(Buffer.from(f.draw(1, 1, { ...still, force: 1 }))));
    assert.ok(sample.equals(Buffer.from(f.draw(0, 1, still))));
  }
});
