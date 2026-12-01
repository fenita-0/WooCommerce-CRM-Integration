const fs=require("node:fs"),path=require("node:path"),Database=require("better-sqlite3");
const file=process.env.DATABASE_FILE||"./data/crm.sqlite";fs.mkdirSync(path.dirname(path.resolve(file)),{recursive:true});
const db=new Database(file);db.pragma("journal_mode=WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS customers(
 id INTEGER PRIMARY KEY AUTOINCREMENT, woo_id INTEGER UNIQUE, first_name TEXT NOT NULL DEFAULT '',
 last_name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL UNIQUE, phone TEXT DEFAULT '',
 city TEXT DEFAULT '', country TEXT DEFAULT '', total_spent REAL DEFAULT 0, orders_count INTEGER DEFAULT 0,
 last_order_at TEXT, notes TEXT DEFAULT '', created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS orders(
 id INTEGER PRIMARY KEY AUTOINCREMENT, woo_id INTEGER UNIQUE, customer_id INTEGER,
 order_number TEXT, status TEXT, total REAL DEFAULT 0, currency TEXT DEFAULT '',
 date_created TEXT, payment_method TEXT DEFAULT '', raw_json TEXT DEFAULT '{}',
 FOREIGN KEY(customer_id) REFERENCES customers(id)
);
CREATE TABLE IF NOT EXISTS communication_templates(
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, subject TEXT DEFAULT '', body TEXT NOT NULL,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS communication_logs(
 id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id INTEGER, channel TEXT, subject TEXT,
 body TEXT, status TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(customer_id) REFERENCES customers(id)
);
CREATE TABLE IF NOT EXISTS activity_logs(
 id INTEGER PRIMARY KEY AUTOINCREMENT, event TEXT NOT NULL, details TEXT DEFAULT '',
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);
module.exports=db;