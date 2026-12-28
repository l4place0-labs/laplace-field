// The array is ordered newest first. Dates are publication dates of these site texts.
export type Note = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  sections: [string, ...string[]][];
  related: [string, string];
};

export const notes: Note[] = [
  {
    slug: 'the-distance-between-dots',
    title: 'The distance between dots',
    date: '2026-12-28',
    category: 'Creative coding',
    excerpt: 'The smallest unit of a point drawing might be the gap between two marks.',
    sections: [
      [
        'A small test',
        'Put two dots on an empty page, a hand’s width apart. They look like two independent things. Move them closer and they become a pair. Add a third at the same interval and suddenly the page has a direction.',
        'The dots have kept their size and color. The new thing in the drawing is a relationship.',
      ],
      [
        'Drawing a shadow',
        'In Wave Field, each line is sampled at almost regular intervals. The lines sit closer together near a crest, where a small change in depth produces very little change in height. Several marks land on the same part of the page.',
        'That gives the slope a dark edge without an instruction to draw a shadow. If I reach for a darker color too early, I lose some of that ambiguity. A shadow can be read as a fold, a distant ridge, or a change of material.',
      ],
      [
        'A useful constraint',
        'Try holding the ink constant for one drawing. Change only the distance between marks. Start with a strict grid and let a single point pull its neighbors out of place. The interesting area is usually just outside the disturbance, where the eye can still reconstruct the original grid.',
      ],
    ],
    related: ['Open Wave Field', '/projects/wave-field/'],
  },
  {
    slug: 'a-stopping-rule',
    title: 'Give the agent a stopping rule',
    date: '2026-12-28',
    category: 'Agent systems',
    excerpt: 'A small design exercise in making an uncertain result legible.',
    sections: [
      [
        'Start at the end',
        'Imagine a tool that checks a claim against a notebook. It can search by keyword and open a matching page. Before deciding how it should search, write down three possible endings.',
        'It found a passage that supports the claim. It found one that contradicts the claim. Or it failed to find enough information. That third ending needs its own place in the interface.',
      ],
      [
        'What changed?',
        'After a tool call, compare the state of the problem with the previous state. A new document, a narrower question, or an explicit error can justify another step. A repeated result with the same query usually cannot.',
        'A fixed step budget gives the loop a ceiling. A check for new information gives it a reason to finish early. The two rules answer different questions.',
      ],
      [
        'Keep the evidence',
        'A useful trace is short enough to read. Keep the query, the passage, and the reason for stopping. If the search tool was unavailable, say so. A reader can then decide whether to try again, supply the missing text, or leave the question open.',
      ],
    ],
    related: ['Step through the agent', '/explorations/#agent'],
  },
  {
    slug: 'a-delay-in-the-loop',
    title: 'A delay in the loop',
    date: '2026-12-28',
    category: 'Systems',
    excerpt: 'A thought experiment about the pause between an action and its visible effect.',
    sections: [
      [
        'The slow tap',
        'Turn the hot tap a little. Nothing happens, so turn it again. By the time the first change reaches your hand, the second one is already traveling down the pipe. For a few seconds, your hand and the tap live in different versions of the shower.',
      ],
      [
        'A minimal model',
        'Set the target to one. Start at zero. At each step, measure the gap between the current value and the target, then add a fraction of the gap. If the fraction is one half, the first three values are 0.5, 0.75, and 0.875.',
        'Now read a measurement from two steps ago. The controller can cross the target and continue pushing in the same direction. The error it sees is real. It is also old.',
      ],
      [
        'A question to carry',
        'When a process oscillates, I want to know the age of the information that drives it. A shorter observation delay may help more than a cleverer correction. The little model leaves out friction, noise, and limits. That makes the cost of waiting easy to isolate.',
      ],
    ],
    related: ['Adjust the delay', '/explorations/#feedback'],
  },
  {
    slug: 'the-shape-of-a-tool',
    title: 'The shape of a tool',
    date: '2026-12-28',
    category: 'Engineering',
    excerpt: 'An interface sketch that begins with the thing you want to take away.',
    sections: [
      [
        'The artifact first',
        'Imagine a program for keeping sketches. At the end of a session I want a picture, the parameters that produced it, and a sentence about what to try next. That is already a rough specification for a directory on disk.',
      ],
      [
        'A reversible decision',
        'If the picture is an ordinary file, I can open it in another viewer. If the parameters are plain text, I can compare two versions. A new interface can arrive later and keep reading the same directory.',
        'There is a cost. Renames, missing files, and mismatched versions become visible. I would rather see those questions early, while the storage model is still small enough to redraw.',
      ],
      [
        'The exit test',
        'Before adding a command, sketch what survives after the tool closes. Which decisions are recorded? Which ones could someone else reproduce? What would be lost if this were the final version of the software?',
      ],
    ],
    related: ['Visit the project archive', '/projects/'],
  },
  {
    slug: 'reading-with-a-model',
    title: 'Reading with a model beside the page',
    date: '2026-12-28',
    category: 'Reading',
    excerpt: 'A way to turn a passage about emergence into a question you can run.',
    sections: [
      [
        'One sentence',
        'Take a sentence about a complicated system arising from simple parts. Copy just the nouns and verbs into the margin. A group of cells follows a rule. The pattern grows. What, exactly, is doing the growing?',
      ],
      [
        'Make it small',
        'A one-dimensional cellular automaton gives those words a possible meaning. A cell is a bit. A rule is a table with eight entries. A pattern is a stack of rows. A new question appears immediately. What happens at the edges?',
        'The page may have been silent about boundaries. The model has to choose. In this experiment the two ends meet, so a pattern that reaches the right edge can reappear at the left.',
      ],
      [
        'Go back',
        'Return to the passage and mark every choice the model forced you to make. Those marks are a compact reading record. They separate the author’s argument from the assumptions you supplied to make it run.',
      ],
    ],
    related: ['Try the cellular automaton', '/explorations/#cells'],
  },
  {
    slug: 'a-map-made-of-visits',
    title: 'A map made of visits',
    date: '2026-12-28',
    category: 'Mathematics',
    excerpt: 'What disappears when you draw a path as a cloud of points?',
    sections: [
      [
        'Two pictures',
        'A walking route and a map of worn floorboards could describe the same room. One tells you what came next. The other tells you where people spent their time.',
      ],
      [
        'Leave out the lines',
        'Run an iterated map and draw a line from every point to its successor. A jump across the page deposits ink in a place the system never occupied. After enough jumps the lines can hide the structure of the visits.',
        'Plot only the endpoints and the crossings disappear. Places with many visits go dark. Order disappears too. Reversing the list would yield the same picture.',
      ],
      [
        'A second view',
        'For a question about sequence, keep a small strip of recent points beside the larger cloud. The two views let you follow an individual step while keeping the distribution in sight. Every visualization chooses which kind of memory to keep.',
      ],
    ],
    related: ['Explore Phase Portrait', '/projects/phase-portrait/'],
  },
];

export function notePath(note: Note) {
  return '/notes/' + note.slug + '/';
}
export function readingTime(note: Note) {
  const words = note.sections.flat().join(' ').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200)) + ' min read';
}
