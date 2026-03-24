const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tasks", {
  getAll: () => ipcRenderer.invoke("tasks:getAll"),
  create: (payload) => ipcRenderer.invoke("tasks:create", payload),
  toggle: (id) => ipcRenderer.invoke("tasks:toggle", id),
  delete: (id) => ipcRenderer.invoke("tasks:delete", id),
});
