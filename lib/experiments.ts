// Periodic boundaries: the leftmost and rightmost cells are neighbors.
export function evolve(seed: number[], rule: number, steps: number) {
  const grid = [seed.slice()];
  const n = seed.length;
  for (let y = 1; y < steps; y++) {
    const row = grid[y - 1];
    grid.push(
      row.map((center, x) => {
        const bits = 4 * row[(x + n - 1) % n] + 2 * center + row[(x + 1) % n];
        return (rule >> bits) & 1;
      }),
    );
  }
  return grid;
}

export function feedback(gain: number, delay: number, steps = 64) {
  const values = [0];
  for (let i = 0; i < steps; i++) {
    const reading = values[Math.max(0, i - delay)];
    values.push(values[i] + gain * (1 - reading));
  }
  return values;
}

export type AgentStep = { action: string; result: string; done?: boolean };
export function plan(search: boolean, read: boolean): AgentStep[] {
  const log: AgentStep[] = [
    {
      action: 'Plan',
      result: 'Check whether the first three values of a half-gain loop are 0.5, 0.75 and 0.875.',
    },
  ];
  if (!search)
    return [
      ...log,
      {
        action: 'Stop · Unknown',
        result: 'Search is unavailable. There is no document to verify.',
        done: true,
      },
    ];
  log.push({ action: 'Search', result: 'One match for “half” in the notebook. A delay in the loop.' });
  if (!read)
    return [
      ...log,
      {
        action: 'Stop · Unknown',
        result: 'A title alone is insufficient evidence. The reader tool is unavailable.',
        done: true,
      },
    ];
  log.push({
    action: 'Read',
    result: '“If the fraction is one half, the first three values are 0.5, 0.75, and 0.875.”',
  });
  log.push({
    action: 'Stop · Supported',
    result: 'All three values match the passage in the note.',
    done: true,
  });
  return log;
}
