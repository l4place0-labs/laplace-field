export type Channel = { name: string; url: string };

// Supply only addresses that belong to you. Empty channels are omitted.
export const profile = {
  name: 'laplace',
  roles: ['Independent Thinker', 'Developer', 'Explorer'],
  tagline: 'Exploring the structure of things.',
  introduction:
    'I’m laplace. I use code to ask questions about systems, intelligence, and the patterns that emerge between them.',
  description:
    'This is a space for working things out in public. Some ideas become small, interactive tools. Others stay as sketches or notes, waiting for a better question.',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '',
  social: [{ name: 'GitHub', url: 'https://github.com/l4place0-labs' }] as Channel[],
  fields: [
    {
      name: 'Engineering',
      text: 'Where should one part of a program end and another begin? I look for boundaries that let me change a decision without rebuilding the whole system.',
      link: '/notes/the-shape-of-a-tool/',
      label: 'Read The shape of a tool',
    },
    {
      name: 'Artificial Intelligence',
      text: 'The interesting part of an agent is often its environment. I like to make the available tools, memory, and stopping rules visible.',
      link: '/explorations/#agent',
      label: 'Try the agent loop',
    },
    {
      name: 'Systems Thinking',
      text: 'I draw loops to follow the route from a decision to its consequences and back. Delays make even familiar systems surprising.',
      link: '/explorations/#feedback',
      label: 'Adjust a feedback loop',
    },
    {
      name: 'Complex Systems',
      text: 'A row of cells is a small enough world to understand completely. It can still produce a picture I would never have predicted.',
      link: '/explorations/#cells',
      label: 'Grow a cellular pattern',
    },
    {
      name: 'Mathematics',
      text: 'A formula can be a drawing instruction. Iteration, symmetry, and projection are my favorite ways to move from symbols to something I can see.',
      link: '/projects/phase-portrait/',
      label: 'See Phase Portrait',
    },
    {
      name: 'Creative Computing',
      text: 'I use computation as a drawing medium, working with the texture of points, the rhythm of repetition, and the small accidents of sampling.',
      link: '/projects/wave-field/',
      label: 'Play with Wave Field',
    },
  ],
};
