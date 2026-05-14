import Papa from 'papaparse';
import { v4 as uuid } from 'uuid';

import { RelationshipGraph, type Person } from '../tree/relationship-graph';

export type CsvColumnMap = {
  id: string;
  name: string;
  birth?: string;
  death?: string;
  gender?: string;
  parent1?: string;
  parent2?: string;
  spouse?: string;
};

const defaultMap: CsvColumnMap = {
  id: 'id',
  name: 'name',
  birth: 'birth',
  death: 'death',
  gender: 'gender',
  parent1: 'parent1',
  parent2: 'parent2',
  spouse: 'spouse',
};

export function importCsv(csvText: string, map: CsvColumnMap = defaultMap): RelationshipGraph {
  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const g = new RelationshipGraph();
  const idMap = new Map<string, string>();

  for (const row of parsed.data) {
    const ext = row[map.id] ?? uuid();
    const internal = idMap.get(ext) ?? uuid();
    idMap.set(ext, internal);
    const person: Person = {
      id: internal,
      name: row[map.name] ?? 'Unknown',
      birth: map.birth ? row[map.birth] || undefined : undefined,
      death: map.death ? row[map.death] || undefined : undefined,
      gender: (map.gender ? (row[map.gender] as Person['gender']) : undefined) || undefined,
    };
    g.upsert(person);
  }

  for (const row of parsed.data) {
    const me = idMap.get(row[map.id] ?? '');
    if (!me) continue;
    for (const k of [map.parent1, map.parent2]) {
      if (!k) continue;
      const pid = row[k];
      const mapped = pid ? idMap.get(pid) : undefined;
      if (mapped) g.addParent(me, mapped);
    }
    if (map.spouse) {
      const sp = row[map.spouse];
      const mapped = sp ? idMap.get(sp) : undefined;
      if (mapped) g.addSpouse(me, mapped);
    }
  }
  return g;
}
