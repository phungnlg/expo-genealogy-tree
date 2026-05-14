export type Person = {
  id: string;
  name: string;
  birth?: string;
  death?: string;
  gender?: 'M' | 'F' | 'X';
  notes?: string;
};

export class RelationshipGraph {
  private people = new Map<string, Person>();
  private parentOf = new Map<string, Set<string>>();
  private childrenOf = new Map<string, Set<string>>();
  private spousesOf = new Map<string, Set<string>>();

  upsert(p: Person) {
    this.people.set(p.id, p);
  }

  list(): Person[] {
    return [...this.people.values()];
  }

  addParent(childId: string, parentId: string) {
    if (!this.parentOf.has(childId)) this.parentOf.set(childId, new Set());
    if (!this.childrenOf.has(parentId)) this.childrenOf.set(parentId, new Set());
    this.parentOf.get(childId)!.add(parentId);
    this.childrenOf.get(parentId)!.add(childId);
  }

  addSpouse(a: string, b: string) {
    if (!this.spousesOf.has(a)) this.spousesOf.set(a, new Set());
    if (!this.spousesOf.has(b)) this.spousesOf.set(b, new Set());
    this.spousesOf.get(a)!.add(b);
    this.spousesOf.get(b)!.add(a);
  }

  parents(id: string): Set<string> {
    return this.parentOf.get(id) ?? new Set();
  }

  children(id: string): Set<string> {
    return this.childrenOf.get(id) ?? new Set();
  }

  spouses(id: string): Set<string> {
    return this.spousesOf.get(id) ?? new Set();
  }

  generationOf(id: string, rootId?: string): number {
    const root = rootId ?? this.findRoot();
    if (!root || id === root) return 0;
    const visited = new Set<string>();
    const queue: [string, number][] = [[root, 0]];
    while (queue.length) {
      const [cur, gen] = queue.shift()!;
      if (visited.has(cur)) continue;
      visited.add(cur);
      if (cur === id) return gen;
      for (const c of this.children(cur)) {
        queue.push([c, gen + 1]);
      }
    }
    return 0;
  }

  private findRoot(): string | undefined {
    for (const id of this.people.keys()) {
      if (this.parents(id).size === 0) return id;
    }
    return [...this.people.keys()][0];
  }
}
