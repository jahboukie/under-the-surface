/**
 * Database layer — wraps sql.js with helper functions.
 * Initializes an in-memory SQLite database seeded with occupation/task data.
 * No server required — everything runs in the browser.
 */

import { OCCUPATIONS } from './occupations.js';
import { TASKS, TASK_TOOL_MATCHING } from './tasks.js';
import { AI_TOOLS } from './ai-tools.js';

let db = null;

/**
 * Initialize the database with schema and seed data.
 * Must be called once on app startup.
 */
export async function initDB() {
  const SQL = await window.initSqlJs({
    locateFile: file => `https://sql.js.org/dist/${file}`,
  });
  
  db = new SQL.Database();

  // Create schema
  db.run(`
    CREATE TABLE IF NOT EXISTS occupations (
      id INTEGER PRIMARY KEY,
      onet_code TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      median_wage_usd REAL,
      description TEXT
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY,
      occupation_id INTEGER NOT NULL,
      description TEXT NOT NULL,
      importance_weight REAL DEFAULT 0.5,
      time_allocation REAL DEFAULT 5.0,
      cognitive_routineness INTEGER DEFAULT 50,
      language_processability INTEGER DEFAULT 50,
      sensory_independence INTEGER DEFAULT 80,
      decision_determinism INTEGER DEFAULT 50,
      data_availability INTEGER DEFAULT 50,
      regulatory_risk INTEGER DEFAULT 10,
      error_severity INTEGER DEFAULT 30,
      reputational_exposure INTEGER DEFAULT 20,
      reversibility_risk INTEGER DEFAULT 20,
      dependency_chain_risk INTEGER DEFAULT 20
    );
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS ai_tools (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      vendor TEXT,
      category TEXT,
      monthly_cost_usd REAL,
      integration_hours REAL DEFAULT 16,
      maintenance_annual REAL DEFAULT 500,
      capability_tags TEXT,
      url TEXT
    );
  `);

  // Seed occupations
  const occStmt = db.prepare(`
    INSERT OR IGNORE INTO occupations (id, onet_code, title, category, median_wage_usd, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const o of OCCUPATIONS) {
    occStmt.run([o.id, o.onet_code, o.title, o.category, o.median_wage_usd, o.description]);
  }
  occStmt.free();

  // Seed tasks
  const taskStmt = db.prepare(`
    INSERT OR IGNORE INTO tasks (id, occupation_id, description, importance_weight, time_allocation,
      cognitive_routineness, language_processability, sensory_independence, decision_determinism, data_availability,
      regulatory_risk, error_severity, reputational_exposure, reversibility_risk, dependency_chain_risk)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const t of TASKS) {
    taskStmt.run([
      t.id, t.occupation_id, t.description, t.importance_weight, t.time_allocation,
      t.cognitive_routineness, t.language_processability, t.sensory_independence, t.decision_determinism, t.data_availability,
      t.regulatory_risk, t.error_severity, t.reputational_exposure, t.reversibility_risk, t.dependency_chain_risk,
    ]);
  }
  taskStmt.free();

  // Seed AI tools
  const toolStmt = db.prepare(`
    INSERT OR IGNORE INTO ai_tools (id, name, vendor, category, monthly_cost_usd, integration_hours, maintenance_annual, capability_tags, url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const tool of AI_TOOLS) {
    toolStmt.run([
      tool.id, tool.name, tool.vendor, tool.category, tool.monthly_cost_usd,
      tool.integration_hours, tool.maintenance_annual, JSON.stringify(tool.capability_tags), tool.url,
    ]);
  }
  toolStmt.free();

  // Create indexes
  db.run('CREATE INDEX IF NOT EXISTS idx_tasks_occ ON tasks(occupation_id)');
  db.run('CREATE INDEX IF NOT EXISTS idx_occ_title ON occupations(title)');

  return db;
}

/**
 * Search occupations by title (fuzzy match).
 */
export function searchOccupations(query) {
  if (!db || !query || query.length < 2) return [];
  const results = db.exec(
    `SELECT id, onet_code, title, category, median_wage_usd, description
     FROM occupations
     WHERE LOWER(title) LIKE LOWER('%' || ? || '%')
     ORDER BY title
     LIMIT 12`,
    [query]
  );
  if (!results.length) return [];
  return results[0].values.map(row => ({
    id: row[0], onet_code: row[1], title: row[2],
    category: row[3], median_wage_usd: row[4], description: row[5],
  }));
}

/**
 * Get all tasks for an occupation.
 */
export function getTasksForOccupation(occupationId) {
  if (!db) return [];
  const results = db.exec(
    `SELECT * FROM tasks WHERE occupation_id = ? ORDER BY time_allocation DESC`,
    [occupationId]
  );
  if (!results.length) return [];
  const columns = results[0].columns;
  return results[0].values.map(row => {
    const obj = {};
    columns.forEach((col, i) => { obj[col] = row[i]; });
    return obj;
  });
}

/**
 * Get an AI tool by ID.
 */
export function getToolById(toolId) {
  if (!db || !toolId) return null;
  const results = db.exec(`SELECT * FROM ai_tools WHERE id = ?`, [toolId]);
  if (!results.length || !results[0].values.length) return null;
  const columns = results[0].columns;
  const row = results[0].values[0];
  const obj = {};
  columns.forEach((col, i) => { obj[col] = row[i]; });
  return obj;
}

/**
 * Get the best tool match for a task.
 */
export function getBestToolForTask(taskId) {
  const match = TASK_TOOL_MATCHING[taskId];
  if (!match) return null;
  const tool = getToolById(match.toolId);
  if (!tool) return null;
  return { ...tool, match_confidence: match.confidence };
}

/**
 * Get all occupations.
 */
export function getAllOccupations() {
  if (!db) return [];
  const results = db.exec(`SELECT id, onet_code, title, category, median_wage_usd, description FROM occupations ORDER BY category, title`);
  if (!results.length) return [];
  return results[0].values.map(row => ({
    id: row[0], onet_code: row[1], title: row[2],
    category: row[3], median_wage_usd: row[4], description: row[5],
  }));
}

/**
 * Get unique categories.
 */
export function getCategories() {
  if (!db) return [];
  const results = db.exec(`SELECT DISTINCT category FROM occupations ORDER BY category`);
  if (!results.length) return [];
  return results[0].values.map(row => row[0]);
}
