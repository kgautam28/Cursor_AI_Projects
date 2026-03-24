#!/usr/bin/env node

import readline from "readline";
import { getAllTasks, createTask, toggleTask, deleteTask } from "./lib/db.js";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function question(prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve));
}

function showTasks(tasks) {
  if (tasks.length === 0) {
    console.log("\n  No tasks yet.\n");
    return;
  }
  tasks.forEach((t, i) => {
    const mark = t.completed ? "[x]" : "[ ]";
    const line = t.description ? `${t.title}\n    ${t.description}` : t.title;
    console.log(`  ${i + 1}. ${mark} ${line}  (id: ${t.id})`);
  });
  console.log("");
}

function showMenu() {
  console.log("\n--- Task Manager ---");
  console.log("  1. List tasks");
  console.log("  2. Add task");
  console.log("  3. Toggle complete (by number)");
  console.log("  4. Delete task (by number)");
  console.log("  5. Quit");
  console.log("");
}

async function main() {
  console.log("Task Manager (SQLite) — Mac console app\n");

  while (true) {
    showMenu();
    const choice = await question("Choice (1–5): ");

    switch (choice.trim()) {
      case "1": {
        const tasks = getAllTasks();
        console.log("\nTasks:");
        showTasks(tasks);
        break;
      }
      case "2": {
        const title = await question("Title: ");
        if (!title.trim()) {
          console.log("Title cannot be empty.\n");
          break;
        }
        const description = await question("Description (optional): ");
        const id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        createTask(id, title.trim(), description.trim());
        console.log("Task added.\n");
        break;
      }
      case "3": {
        const tasks = getAllTasks();
        if (tasks.length === 0) {
          console.log("No tasks to toggle.\n");
          break;
        }
        console.log("");
        showTasks(tasks);
        const num = await question("Task number to toggle: ");
        const index = parseInt(num, 10) - 1;
        if (index >= 0 && index < tasks.length) {
          toggleTask(tasks[index].id);
          console.log("Toggled.\n");
        } else {
          console.log("Invalid number.\n");
        }
        break;
      }
      case "4": {
        const tasks = getAllTasks();
        if (tasks.length === 0) {
          console.log("No tasks to delete.\n");
          break;
        }
        console.log("");
        showTasks(tasks);
        const num = await question("Task number to delete: ");
        const index = parseInt(num, 10) - 1;
        if (index >= 0 && index < tasks.length) {
          deleteTask(tasks[index].id);
          console.log("Deleted.\n");
        } else {
          console.log("Invalid number.\n");
        }
        break;
      }
      case "5":
        console.log("Bye.\n");
        rl.close();
        process.exit(0);
      default:
        console.log("Enter 1–5.\n");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
