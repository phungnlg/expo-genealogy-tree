import { create } from 'zustand';

import { RelationshipGraph } from '../tree/relationship-graph';

type State = {
  graph: RelationshipGraph;
  replace: (g: RelationshipGraph) => void;
};

export const useTreeStore = create<State>((set) => ({
  graph: seedGraph(),
  replace: (g) => set({ graph: g }),
}));

function seedGraph(): RelationshipGraph {
  const g = new RelationshipGraph();
  g.upsert({ id: 'gp', name: 'Henry Tran' });
  g.upsert({ id: 'gm', name: 'Mary Tran' });
  g.upsert({ id: 'd', name: 'David Tran' });
  g.upsert({ id: 'm', name: 'Lisa Tran' });
  g.upsert({ id: 'me', name: 'Phung Nguyen' });
  g.upsert({ id: 'sis', name: 'Anna Nguyen' });
  g.addSpouse('gp', 'gm');
  g.addParent('d', 'gp');
  g.addParent('d', 'gm');
  g.addSpouse('d', 'm');
  g.addParent('me', 'd');
  g.addParent('me', 'm');
  g.addParent('sis', 'd');
  g.addParent('sis', 'm');
  return g;
}
