import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';

export type SecurityScenario = {
  case_id: string;
  field: 'login_email' | 'checkout_name';
  value: string;
  expected: 'reject';
};

export function loadSecurityScenarios(): SecurityScenario[] {
  const file = resolve(process.cwd(), 'data', 'security-scenarios.csv');
  const rows = parse(readFileSync(file, 'utf8'), {
    columns: true,
    skip_empty_lines: true,
    bom: true,
  }) as Record<string, string>[];

  const requiredColumns = ['case_id', 'field', 'value', 'expected'];
  if (rows.length === 0) throw new Error(`Missing security data rows in ${file}`);

  for (const row of rows) {
    for (const column of requiredColumns) {
      if (!(column in row)) throw new Error(`Missing CSV column "${column}" in ${file}`);
    }
    if (row.expected !== 'reject') {
      throw new Error(`Invalid expected value for ${row.case_id}: ${row.expected}`);
    }
  }

  return rows as SecurityScenario[];
}
