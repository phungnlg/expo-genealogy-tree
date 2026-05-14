import type { Person, RelationshipGraph } from './relationship-graph';

export type TreeNode = { person: Person; x: number; y: number };

export function layoutTree(
  g: RelationshipGraph,
  opts: { nodeWidth?: number; nodeHeight?: number; gap?: number } = {},
): TreeNode[] {
  const nodeWidth = opts.nodeWidth ?? 160;
  const nodeHeight = opts.nodeHeight ?? 80;
  const gap = opts.gap ?? 24;

  const byGen = new Map<number, Person[]>();
  for (const p of g.list()) {
    const gen = g.generationOf(p.id);
    const row = byGen.get(gen) ?? [];
    row.push(p);
    byGen.set(gen, row);
  }

  const nodes: TreeNode[] = [];
  const gens = [...byGen.keys()].sort((a, b) => a - b);
  for (const gen of gens) {
    const row = byGen.get(gen)!;
    row.forEach((p, i) => {
      nodes.push({
        person: p,
        x: i * (nodeWidth + gap),
        y: gen * (nodeHeight + gap * 2),
      });
    });
  }
  return nodes;
}
