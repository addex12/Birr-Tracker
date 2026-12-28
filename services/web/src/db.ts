import * as SQLite from 'expo-sqlite';
import { applyMigrations } from './migrations';

export const db = SQLite.openDatabaseSync('business-manager.db');

export function initializeDatabase() {
  applyMigrations(db);
  db.execSync('PRAGMA foreign_keys = ON;');
  db.execSync(`CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL);`);
  const migrations: Record<number, string> = {
    1: `
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS businesses (id INTEGER PRIMARY KEY, name TEXT NOT NULL DEFAULT 'My Business', currency TEXT NOT NULL DEFAULT 'ETB', language TEXT NOT NULL DEFAULT 'en', created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, sku TEXT, unit TEXT NOT NULL DEFAULT 'piece', sale_price REAL NOT NULL DEFAULT 0, purchase_price REAL NOT NULL DEFAULT 0, stock REAL NOT NULL DEFAULT 0, reorder_level REAL NOT NULL DEFAULT 0, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sales (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER, date TEXT NOT NULL, total REAL NOT NULL, paid REAL NOT NULL DEFAULT 0, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sale_lines (id INTEGER PRIMARY KEY AUTOINCREMENT, sale_id INTEGER NOT NULL REFERENCES sales(id) ON DELETE CASCADE, product_id INTEGER REFERENCES products(id), quantity REAL NOT NULL, unit_price REAL NOT NULL, cost_price REAL NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS purchases (id INTEGER PRIMARY KEY AUTOINCREMENT, supplier_id INTEGER, date TEXT NOT NULL, total REAL NOT NULL, paid REAL NOT NULL DEFAULT 0, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS purchase_lines (id INTEGER PRIMARY KEY AUTOINCREMENT, purchase_id INTEGER NOT NULL REFERENCES purchases(id) ON DELETE CASCADE, product_id INTEGER REFERENCES products(id), quantity REAL NOT NULL, unit_price REAL NOT NULL);
    CREATE TABLE IF NOT EXISTS customers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS customer_ledger (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER NOT NULL REFERENCES customers(id), date TEXT NOT NULL, type TEXT NOT NULL, amount REAL NOT NULL, reference TEXT, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS suppliers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS supplier_ledger (id INTEGER PRIMARY KEY AUTOINCREMENT, supplier_id INTEGER NOT NULL REFERENCES suppliers(id), date TEXT NOT NULL, type TEXT NOT NULL, amount REAL NOT NULL, reference TEXT, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, category TEXT NOT NULL, amount REAL NOT NULL, note TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS inventory_adjustments (id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER NOT NULL REFERENCES products(id), date TEXT NOT NULL, quantity REAL NOT NULL, reason TEXT, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS backup_metadata (id INTEGER PRIMARY KEY AUTOINCREMENT, file_name TEXT NOT NULL, imported_at TEXT NOT NULL, record_count INTEGER NOT NULL);
    `,
    2: `
    CREATE INDEX IF NOT EXISTS idx_sales_date ON sales(date);
    CREATE INDEX IF NOT EXISTS idx_purchases_date ON purchases(date);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);
    CREATE INDEX IF NOT EXISTS idx_inventory_product_date ON inventory_adjustments(product_id, date);
    `
  };
  for (const [version, sql] of Object.entries(migrations)) {
    const v = Number(version);
    if (!db.getFirstSync('SELECT version FROM schema_migrations WHERE version = ?', [v])) {
      db.withTransactionSync(() => {
        db.execSync(sql);
        db.runSync('INSERT INTO schema_migrations(version, applied_at) VALUES (?,?)', [v, new Date().toISOString()]);
      });
    }
  }
  const now = new Date().toISOString();
  db.runSync('INSERT OR IGNORE INTO businesses (id,name,currency,language,created_at,updated_at) VALUES (1,?,?,?,?,?)', ['My Business','ETB','en',now,now]);
}

export function createProduct(name: string, salePrice = 0, purchasePrice = 0) {
  const now = new Date().toISOString();
  return db.runSync('INSERT INTO products(name,sale_price,purchase_price,created_at,updated_at) VALUES (?,?,?,?,?)', [name, salePrice, purchasePrice, now, now]).lastInsertRowId;
}

export function recordSale(productId: number, quantity: number, unitPrice: number, paid = 0, customerId?: number) {
  const now = new Date().toISOString();
  return db.withTransactionSync(() => {
    const total = quantity * unitPrice;
    const sale = db.runSync('INSERT INTO sales(customer_id,date,total,paid,created_at,updated_at) VALUES (?,?,?,?,?,?)', [customerId ?? null, today(), total, paid, now, now]);
    const product = db.getFirstSync<{ purchase_price: number }>('SELECT purchase_price FROM products WHERE id=?', [productId]);
    if (!product) throw new Error('Product not found');
    db.runSync('INSERT INTO sale_lines(sale_id,product_id,quantity,unit_price,cost_price) VALUES (?,?,?,?,?)', [sale.lastInsertRowId, productId, quantity, unitPrice, product.purchase_price]);
    db.runSync('UPDATE products SET stock=stock-?,updated_at=? WHERE id=?', [quantity, now, productId]);
    db.runSync('INSERT INTO inventory_adjustments(product_id,date,quantity,reason,created_at) VALUES (?,?,?,?,?)', [productId, today(), -quantity, 'Sale', now]);
    return sale.lastInsertRowId;
  });
}

export function recordPurchase(productId: number, quantity: number, unitPrice: number, paid = 0, supplierId?: number) {
  const now = new Date().toISOString();
  return db.withTransactionSync(() => {
    const purchase = db.runSync('INSERT INTO purchases(supplier_id,date,total,paid,created_at,updated_at) VALUES (?,?,?,?,?,?)', [supplierId ?? null, today(), quantity * unitPrice, paid, now, now]);
    db.runSync('INSERT INTO purchase_lines(purchase_id,product_id,quantity,unit_price) VALUES (?,?,?,?)', [purchase.lastInsertRowId, productId, quantity, unitPrice]);
    db.runSync('UPDATE products SET stock=stock+?,purchase_price=?,updated_at=? WHERE id=?', [quantity, unitPrice, now, productId]);
    db.runSync('INSERT INTO inventory_adjustments(product_id,date,quantity,reason,created_at) VALUES (?,?,?,?,?)', [productId, today(), quantity, 'Purchase', now]);
    return purchase.lastInsertRowId;
  });
}

export const money = (value: number) => `${value.toLocaleString('en-ET', { minimumFractionDigits: 2 })} ETB`;
export const today = () => new Date().toISOString().slice(0, 10);
