import { db } from './db';
import type * as SQLite from 'expo-sqlite';

/** Validates the legacy Birr Tracker JSON shape before any write occurs. */
export function validateBirrTrackerBackup(input: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!input || typeof input !== 'object') errors.push('Backup must be a JSON object');
  const value = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  if (!Array.isArray(value.data) && !Array.isArray(value.transactions) && !Array.isArray(value.sales) && !Array.isArray(value.products) && !value.data) {
    errors.push('Backup contains no recognized transactions, sales, or products');
  }
  for (const key of ['products', 'sales', 'purchases', 'expenses']) {
    if (value[key] !== undefined && !Array.isArray(value[key])) errors.push(`${key} must be an array`);
  }
  return { valid: errors.length === 0, errors };
}

export function exportBackup() {
  const tables = ['businesses','products','sales','sale_lines','purchases','purchase_lines','customers','customer_ledger','suppliers','supplier_ledger','expenses','inventory_adjustments'];
  return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: Object.fromEntries(tables.map(table => [table, db.getAllSync(`SELECT * FROM ${table}`)])) });
}

export type RestorePreview = { valid: boolean; errors: string[]; counts: Record<string, number>; total: number };
export function previewRestore(input: unknown): RestorePreview {
  const validation = validateBirrTrackerBackup(input);
  const root = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const data = (root.data && typeof root.data === 'object' ? root.data : root) as Record<string, unknown>;
  const counts: Record<string, number> = {};
  for (const [key, value] of Object.entries(data)) if (Array.isArray(value)) counts[key] = value.length;
  return { ...validation, counts, total: Object.values(counts).reduce((sum, n) => sum + n, 0) };
}

/** Replaces only recognized rows, atomically. Unknown records are reported, never dropped silently. */
export function restoreBackup(input: unknown) {
  const preview = previewRestore(input);
  if (!preview.valid) throw new Error(preview.errors.join('; '));
  const root = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  const data = (root.data && typeof root.data === 'object' ? root.data : root) as Record<string, unknown>;
  const supported = ['businesses','products','sales','sale_lines','purchases','purchase_lines','customers','customer_ledger','suppliers','supplier_ledger','expenses','inventory_adjustments'];
  const unknown = Object.keys(data).filter(key => Array.isArray(data[key]) && !supported.includes(key));
  if (unknown.length) throw new Error(`Unsupported records would be discarded: ${unknown.join(', ')}`);
  db.withTransactionSync(() => {
    // Delete dependents first so foreign-key enforcement cannot hide a partial restore.
    for (const table of ['sale_lines','purchase_lines','customer_ledger','supplier_ledger','inventory_adjustments','sales','purchases','expenses','products','customers','suppliers']) {
      if (!Array.isArray(data[table])) continue;
      db.runSync(`DELETE FROM ${table}`);
    }
    for (const table of supported.filter(table => table !== 'businesses')) {
      if (!Array.isArray(data[table])) continue;
      for (const row of data[table] as Record<string, unknown>[]) {
        const columns = Object.keys(row);
        if (!columns.length) continue;
        const placeholders = columns.map(() => '?').join(',');
        const values = columns.map(column => {
          const value = row[column];
          return value === null || typeof value === 'string' || typeof value === 'number' ? value : value === undefined ? null : JSON.stringify(value);
        });
        db.runSync(`INSERT INTO ${table} (${columns.join(',')}) VALUES (${placeholders})`, values);
      }
    }
    if (Array.isArray(data.businesses) && data.businesses.length) {
      const business = data.businesses[0] as Record<string, unknown>;
      const allowed = ['id', 'name', 'currency', 'language', 'created_at', 'updated_at'];
      const columns = allowed.filter(column => business[column] !== undefined);
      const values = columns.map(column => business[column]);
      if (columns.length) {
        db.runSync(`INSERT OR REPLACE INTO businesses (${columns.join(',')}) VALUES (${columns.map(() => '?').join(',')})`, values as SQLite.SQLiteBindParams);
      }
    }
    db.runSync('INSERT INTO backup_metadata(file_name, imported_at, record_count) VALUES (?,?,?)', ['restore.json', new Date().toISOString(), preview.total]);
  });
  return preview;
}
