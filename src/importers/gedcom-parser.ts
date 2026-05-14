import { v4 as uuid } from 'uuid';

import { RelationshipGraph } from '../tree/relationship-graph';

type Field = { level: number; tag: string; value: string };
type Record = { id: string; type: string; fields: Field[] };

export function parseGedcom(text: string): RelationshipGraph {
  const lines = text.split(/\r?\n/);
  const records = new Map<string, Record>();
  let current: Record | null = null;

  for (const raw of lines) {
    if (!raw) continue;
    const parts = raw.split(' ');
    const level = Number.parseInt(parts[0]!, 10);
    if (Number.isNaN(level)) continue;

    if (level === 0) {
      if (parts.length >= 3 && parts[1]!.startsWith('@')) {
        const id = parts[1]!;
        const type = parts[2]!;
        current = { id, type, fields: [] };
        records.set(id, current);
      } else {
        current = null;
      }
      continue;
    }
    if (!current) continue;
    const tag = parts[1]!;
    const value = parts.slice(2).join(' ');
    current.fields.push({ level, tag, value });
  }

  const g = new RelationshipGraph();
  const idMap = new Map<string, string>();

  for (const r of records.values()) {
    if (r.type !== 'INDI') continue;
    const internal = uuid();
    idMap.set(r.id, internal);
    const nameField = r.fields.find((f) => f.tag === 'NAME');
    const sexField = r.fields.find((f) => f.tag === 'SEX');
    const name = (nameField?.value ?? 'Unknown').replace(/\//g, '').trim();
    g.upsert({
      id: internal,
      name: name || 'Unknown',
      gender: (sexField?.value as 'M' | 'F' | 'X') || undefined,
    });
  }

  for (const r of records.values()) {
    if (r.type !== 'FAM') continue;
    const husb = idMap.get(r.fields.find((f) => f.tag === 'HUSB')?.value ?? '');
    const wife = idMap.get(r.fields.find((f) => f.tag === 'WIFE')?.value ?? '');
    if (husb && wife) g.addSpouse(husb, wife);
    for (const c of r.fields.filter((f) => f.tag === 'CHIL')) {
      const child = idMap.get(c.value);
      if (!child) continue;
      if (husb) g.addParent(child, husb);
      if (wife) g.addParent(child, wife);
    }
  }
  return g;
}
