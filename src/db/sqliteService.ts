import * as SQLite from 'expo-sqlite';
import { schema } from './schema';
import { seedData } from './seed';
import { Category, Scenario, Step, ImprovisedResource, HistoryEntry, ScenarioResult } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export async function initDB() {
  if (db) return;
  db = await SQLite.openDatabaseAsync('aidfield.db');
  
  // Create tables
  await db.execAsync(schema);

  // Check if seeded
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM categories');
  if (result && result.count === 0) {
    await seedDB(db);
  }
}

async function seedDB(database: SQLite.SQLiteDatabase) {
  // Use a transaction for seeding
  await database.withTransactionAsync(async () => {
    // Insert categories
    for (const cat of seedData.categories) {
      await database.runAsync(
        'INSERT INTO categories (id, name, name_sw, icon, color, scenario_count) VALUES (?, ?, ?, ?, ?, ?)',
        [cat.id, cat.name, cat.name_sw, cat.icon, cat.color, cat.scenario_count]
      );
    }
    
    // Insert scenarios
    for (const sc of seedData.scenarios) {
      await database.runAsync(
        'INSERT INTO scenarios (id, category_id, title, title_sw, description, description_sw, keywords, urgency_level, is_critical, step_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [sc.id, sc.category_id, sc.title, sc.title_sw, sc.description, sc.description_sw, sc.keywords, sc.urgency_level, sc.is_critical ? 1 : 0, sc.step_count]
      );
    }
    
    // Insert steps
    for (const st of seedData.steps) {
      await database.runAsync(
        'INSERT INTO steps (scenario_id, step_number, instruction, instruction_sw, duration_seconds, duration_label, urgency_level) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [st.scenario_id, st.step_number, st.instruction, st.instruction_sw, st.duration_seconds, st.duration_label, st.urgency_level]
      );
    }
    
    // Insert resources
    for (const res of seedData.resources) {
      await database.runAsync(
        'INSERT INTO improvised_resources (scenario_id, item, alternative) VALUES (?, ?, ?)',
        [res.scenario_id, res.item, res.alternative]
      );
    }
    
    // Insert default settings
    await database.runAsync("INSERT INTO user_settings (key, value) VALUES ('language', 'en')");
    await database.runAsync("INSERT INTO user_settings (key, value) VALUES ('tts_speed', '0.85')");
    await database.runAsync("INSERT INTO user_settings (key, value) VALUES ('ai_enabled', '1')");
    await database.runAsync("INSERT INTO user_settings (key, value) VALUES ('emergency_numbers', '999,112')");
    await database.runAsync("INSERT INTO user_settings (key, value) VALUES ('offline_only_mode', '0')");
  });
}

export async function getCategories(): Promise<Category[]> {
  if (!db) await initDB();
  return db!.getAllAsync<Category>('SELECT * FROM categories');
}

export async function getCriticalScenarios(): Promise<Scenario[]> {
  if (!db) await initDB();
  return db!.getAllAsync<Scenario>('SELECT * FROM scenarios WHERE is_critical = 1');
}

export async function getScenariosByCategory(categoryId: number): Promise<Scenario[]> {
  if (!db) await initDB();
  return db!.getAllAsync<Scenario>('SELECT * FROM scenarios WHERE category_id = ?', categoryId);
}

export async function getAllScenarios(): Promise<Scenario[]> {
  if (!db) await initDB();
  return db!.getAllAsync<Scenario>('SELECT * FROM scenarios');
}

export async function getFullScenario(scenarioId: number): Promise<ScenarioResult | null> {
  if (!db) await initDB();
  
  const scenario = await db!.getFirstAsync<Scenario>('SELECT * FROM scenarios WHERE id = ?', [scenarioId]);
  if (!scenario) return null;
  
  const steps = await db!.getAllAsync<Step>('SELECT * FROM steps WHERE scenario_id = ? ORDER BY step_number', [scenarioId]);
  const resources = await db!.getAllAsync<ImprovisedResource>('SELECT * FROM improvised_resources WHERE scenario_id = ?', [scenarioId]);
  
  return { scenario, steps, resources };
}

export async function saveHistory(entry: Omit<HistoryEntry, 'id'>): Promise<void> {
  if (!db) await initDB();
  await db!.runAsync(
    'INSERT INTO history (scenario_id, query_text, response_type, ai_analysis, started_at, completed_at, is_bookmarked) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [entry.scenario_id, entry.query_text, entry.response_type, entry.ai_analysis, entry.started_at, entry.completed_at, entry.is_bookmarked ? 1 : 0]
  );
}

export async function getHistory(): Promise<HistoryEntry[]> {
  if (!db) await initDB();
  return db!.getAllAsync<HistoryEntry>('SELECT * FROM history ORDER BY id DESC');
}

export async function getSettings(): Promise<Record<string, string>> {
  if (!db) await initDB();
  const rows = await db!.getAllAsync<{ key: string, value: string }>('SELECT * FROM user_settings');
  const settings: Record<string, string> = {};
  rows.forEach(row => {
    settings[row.key] = row.value;
  });
  return settings;
}
