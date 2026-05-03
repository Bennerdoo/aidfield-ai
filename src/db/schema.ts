export const schema = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  name_sw TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  scenario_count INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS scenarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  title_sw TEXT NOT NULL,
  description TEXT NOT NULL,
  description_sw TEXT NOT NULL,
  keywords TEXT NOT NULL,
  urgency_level TEXT NOT NULL CHECK(urgency_level IN ('low','medium','high','critical')),
  is_critical INTEGER DEFAULT 0,
  step_count INTEGER DEFAULT 0,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS steps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  scenario_id INTEGER NOT NULL,
  step_number INTEGER NOT NULL,
  instruction TEXT NOT NULL,
  instruction_sw TEXT NOT NULL,
  duration_seconds INTEGER,
  duration_label TEXT,
  urgency_level TEXT,
  FOREIGN KEY (scenario_id) REFERENCES scenarios(id)
);

CREATE TABLE IF NOT EXISTS improvised_resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  scenario_id INTEGER NOT NULL,
  item TEXT NOT NULL,
  alternative TEXT NOT NULL,
  FOREIGN KEY (scenario_id) REFERENCES scenarios(id)
);

CREATE TABLE IF NOT EXISTS history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  scenario_id INTEGER,
  query_text TEXT,
  response_type TEXT NOT NULL CHECK(response_type IN ('offline','ai','training')),
  ai_analysis TEXT,
  started_at TEXT NOT NULL,
  completed_at TEXT,
  is_bookmarked INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS user_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;
