-- SQLite schema for Sarvarbek Hasanov Portfolio

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  num TEXT NOT NULL,
  title TEXT NOT NULL,
  city TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL,
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  highlights_json TEXT NOT NULL,
  stack_json TEXT NOT NULL,
  domain TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profile_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  project_type TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
