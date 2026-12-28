// Coordinates are fractions of the composition, independent of the pixel density.
export type Plot = (x: number, y: number, size: number, opacity: number, depth: number) => void;
const { sin, cos, exp, PI } = Math;
const TAU = 2 * PI;
const bump = (x: number, center: number, width: number) => exp(-(((x - center) / width) ** 2));

export function randomStream(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function ridge(x: number, z: number) {
  const u = x + 0.03 * sin(TAU * (z + 0.25));
  const east = bump(u, 0.88 - 0.178 * z, 0.168 + 0.058 * z);
  const west = bump(x, 0.028 - 0.24 * z, 0.163);
  const mid = bump(x, 0.485 + 0.128 * z, 0.132);
  const fold = 0.041 * sin(13.1 * x + 5.92 * z) + 0.013 * cos(21 * x - 6 * z + 1);
  return (
    0.751 +
    0.096 * z -
    east * (0.343 - 0.224 * z) -
    west * (0.134 + 0.04 * z) -
    mid * 0.046 +
    fold * (0.83 + east * 0.78) -
    bump(x, 1.035, 0.11) * 0.187 +
    0.017 * sin(8 * x + z * 11) +
    0.005 * sin(37 * x + z * 8) * (east + 0.3)
  );
}

export function terrain(plot: Plot, density = 1) {
  const rand = randomStream(53);
  const rows = Math.round(243 * density);
  for (let j = 0; j < rows; j++) {
    const z = j / rows;
    const count = Math.round(900 * density);
    const shift = rand() * 0.35;
    for (let i = 0; i < count; i++) {
      const x = -0.04 + 1.08 * ((i + shift) / count);
      const y = ridge(x, z);
      const speck = rand();
      const scatter = 0.0003 + 0.0008 * z + (speck < 0.22 ? 0.007 : 0) + (speck < 0.056 ? 0.078 : 0);
      const pace = 0.83 + 0.17 * cos(x * 11 + z * 16);
      const alpha = (0.54 + 0.46 * rand()) * (1 - z ** 4) * pace;
      const size = (1.27 + 0.81 * z) * (0.65 + 0.76 * rand());
      plot(x + (rand() - 0.5) * scatter, y + (rand() + rand() - 1) * scatter, size, alpha, z);
    }
  }
  for (let j = 0; j < 63 * density; j++) {
    const z = j / (63 * density);
    for (let i = 0; i < 472 * density; i++) {
      const x = -0.1 + (1.2 * i) / (472 * density) + 0.078 * z;
      const y =
        0.746 +
        0.09 * z -
        0.069 * sin(8 * x - z * 2.3 + 2.9) +
        0.028 * cos(16 * x + z * 3) -
        0.208 * bump(x, 1.05 + 0.14 * z, 0.211) -
        0.108 * bump(x, -0.06, 0.185);
      const a = (0.46 + 0.42 * rand()) * (1 - z ** 3);
      plot(x + rand() * 0.00014, y + rand() * 0.0003, 1.52 + 0.99 * z, a, 1 + z);
    }
  }
}
