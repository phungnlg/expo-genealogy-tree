import * as XLSX from 'xlsx';

import { importCsv, type CsvColumnMap } from './csv-importer';
import type { RelationshipGraph } from '../tree/relationship-graph';

export function importXls(
  buffer: ArrayBuffer,
  opts: { sheet?: string; map?: CsvColumnMap } = {},
): RelationshipGraph {
  const wb = XLSX.read(buffer, { type: 'array' });
  const sheetName = opts.sheet ?? wb.SheetNames[0];
  const sheet = wb.Sheets[sheetName];
  const csvText = XLSX.utils.sheet_to_csv(sheet);
  return importCsv(csvText, opts.map);
}
