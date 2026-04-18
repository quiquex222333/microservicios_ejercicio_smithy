import Database from "better-sqlite3";

const db = new Database("airbnb.db");

db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS listings (
  id TEXT PRIMARY KEY,
  host_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  price_per_night REAL NOT NULL CHECK(price_per_night > 0),
  available_from TEXT,
  available_to TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)
`);

export default db;

