# Task Manager CLI

Console task manager for Mac. Tasks are stored in SQLite (`data/tasks.db`).

## Run on Mac

```bash
cd /Users/batbond/Documents/my-interview/task-manager-cli
npm install
npm start
```

Or run directly:

```bash
node index.js
```

## Menu

1. **List tasks** – Show all tasks with [ ] / [x] for incomplete/complete
2. **Add task** – Enter title and optional description
3. **Toggle complete** – Enter the task number from the list
4. **Delete task** – Enter the task number to remove
5. **Quit** – Exit the app
