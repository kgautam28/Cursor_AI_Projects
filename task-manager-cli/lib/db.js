import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "tasks.db");

function getDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      completed INTEGER NOT NULL DEFAULT 0
    )
  `);
  return db;
}

export function getAllTasks() {
  const db = getDb();
  const rows = db.prepare("SELECT id, title, description, completed FROM tasks ORDER BY id").all();
  db.close();
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    completed: Boolean(r.completed),
  }));
}

export function createTask(id, title, description) {
  const db = getDb();
  db.prepare("INSERT INTO tasks (id, title, description, completed) VALUES (?, ?, ?, 0)").run(id, title, description ?? "");
  db.close();
}

export function toggleTask(id) {
  const db = getDb();
  db.prepare("UPDATE tasks SET completed = NOT completed WHERE id = ?").run(id);
  db.close();
}

export function deleteTask(id) {
  const db = getDb();
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  db.close();
}
