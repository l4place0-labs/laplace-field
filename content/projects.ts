import type { Artwork } from '@/lib/particles';

export type Project = {
  id: Artwork;
  name: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  alt: string;
  question: string;
  process: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    id: 'wave-field',
    name: 'Wave Field',
    category: 'Generative landscape',
    status: 'Interactive study',
    description: 'A landscape of individual marks, suspended between a mountain and a wave.',
    tags: ['TypeScript', 'Canvas 2D', 'Web Workers'],
    alt: 'A red sun behind a sweeping ridge of black particles.',
    question: 'When do separate points become a surface?',
    process: [
      'Start with a row of evenly spaced points. Bend the row into a long curve, then draw it again with a small change in phase. Where the curves bunch up, the ink gets darker. The shadow is simply a crowd of points.',
      'The second layer keeps its spacing almost intact. It reads like a net under the rougher surface. Move across the slope to separate the layers, or pause the drawing to look for the individual marks.',
    ],
  },
  {
    id: 'orbit-loom',
    name: 'Orbit Loom',
    category: 'Computational geometry',
    status: 'Interactive study',
    description: 'A family of ellipses threaded around a single loop.',
    tags: ['Parametric curves', 'Projection', 'Canvas 2D'],
    alt: 'Pale loops forming a twisted ring on black paper with a red center.',
    question: 'How much volume can a line hold?',
    process: [
      'Each thread is an ellipse. Its center follows a circle while its axes turn through one and a half revolutions. By the time the last ellipse meets the first, its axes point in opposite directions, but the outline matches.',
      'Project the ring onto a flat page and the threads seem to pass in front of one another. Change the motion amplitude to loosen the weave. Watch the narrow bands where independently drawn lines appear to move together.',
    ],
  },
  {
    id: 'phase-portrait',
    name: 'Phase Portrait',
    category: 'Dynamical systems',
    status: 'Interactive study',
    description: 'A trace of the places a pair of coupled equations keeps visiting.',
    tags: ['De Jong map', 'Iteration', 'TypeScript'],
    alt: 'An inky, folded attractor on vermilion paper.',
    question: 'What does a rule look like after it repeats?',
    process: [
      'Each step uses the previous coordinates in both equations. The next x is sin(1.4y) − cos(−2.3x). The next y is sin(2.4x) − cos(−2.1y). Plot the new point, keep its coordinates, and repeat.',
      'The dark folds record frequent visits. The white gaps record places this run never reached. The animation gently displaces the printed points so you can inspect their density. Pause and set amplitude to zero to see the original sample.',
    ],
  },
];

export function cover(project: Project) {
  return '/art/' + project.id + '-print.webp';
}
export function projectPath(project: Project) {
  return '/projects/' + project.id + '/';
}
