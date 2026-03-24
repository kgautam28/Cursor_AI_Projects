const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

let dataDir = path.join(process.cwd(), "data");

function setDataDir(dir) {
  dataDir = dir;
}

function getDbPath() {
  return path.join(dataDir, "tasks.db");
}

function getDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const db = new Database(getDbPath());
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

function getAllTasks() {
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

function createTask(id, title, description) {
  const db = getDb();
  db.prepare("INSERT INTO tasks (id, title, description, completed) VALUES (?, ?, ?, 0)").run(id, title, description ?? "");
  db.close();
}

function toggleTask(id) {
  const db = getDb();
  db.prepare("UPDATE tasks SET completed = NOT completed WHERE id = ?").run(id);
  db.close();
}

function deleteTask(id) {
  const db = getDb();
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  db.close();
}

module.exports = {
  setDataDir,
  getAllTasks,
  createTask,
  toggleTask,
  deleteTask,
};
