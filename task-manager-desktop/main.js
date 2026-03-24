const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const db = require("./lib/db.js");

const isDev = process.env.NODE_ENV === "development";

function createWindow() {
  const win = new BrowserWindow({
    width: 560,
    height: 640,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: "Task Manager",
  });

  win.loadFile("index.html");
  if (isDev) win.webContents.openDevTools();
}

app.whenReady().then(() => {
  db.setDataDir(app.getPath("userData"));
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

ipcMain.handle("tasks:getAll", () => db.getAllTasks());
ipcMain.handle("tasks:create", (_, { id, title, description }) => {
  db.createTask(id, title, description ?? "");
});
ipcMain.handle("tasks:toggle", (_, id) => db.toggleTask(id));
ipcMain.handle("tasks:delete", (_, id) => db.deleteTask(id));
