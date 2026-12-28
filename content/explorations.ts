export const experiments = [
  {
    id: 'cells',
    type: 'Complex systems',
    title: 'A world one row wide',
    question: 'How far can three bits of local information take us?',
    body: 'The first row starts with one live cell. Each cell looks at itself and its two neighbors to decide the next row. Change the rule or flip a cell on the seed strip.',
  },
  {
    id: 'feedback',
    type: 'Control theory',
    title: 'Late corrections',
    question: 'Why does a controller keep missing a steady target?',
    body: 'The line tracks a target of one. Each step adds a fraction of the last observed error. Increase the delay and watch what happens when the controller acts on old information.',
  },
  {
    id: 'agent',
    type: 'Agent design',
    title: 'A small agent loop',
    question: 'What should an agent do when a tool is missing?',
    body: 'Walk through a rule-based agent that must find a note and check a claim against it. Disable a tool to see how the plan changes. This is a local simulation with a fixed set of actions.',
  },
] as const;
