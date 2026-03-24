const formPanel = document.getElementById("formPanel");
const taskList = document.getElementById("taskList");
const inputTitle = document.getElementById("inputTitle");
const inputDesc = document.getElementById("inputDesc");

async function loadTasks() {
  const tasks = await window.tasks.getAll();
  renderTasks(tasks);
}

function renderTasks(tasks) {
  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="empty">No tasks yet. Click "Add Task" to create one.</p>';
    return;
  }
  taskList.innerHTML = tasks.map((t) => `
    <div class="task-card ${t.completed ? "done" : ""}" data-id="${escapeHtml(t.id)}">
      <div class="task-body">
        <p class="task-title">${escapeHtml(t.title)}</p>
        ${t.description ? `<p class="task-desc">${escapeHtml(t.description)}</p>` : ""}
      </div>
      <div class="task-actions">
        <label>
          <input type="checkbox" ${t.completed ? "checked" : ""} data-action="toggle" />
          Complete
        </label>
        <button type="button" class="btn-danger" data-action="delete">Delete</button>
      </div>
    </div>
  `).join("");

  taskList.querySelectorAll("[data-action=toggle]").forEach((el) => {
    el.addEventListener("change", async () => {
      const id = el.closest(".task-card").dataset.id;
      await window.tasks.toggle(id);
      loadTasks();
    });
  });
  taskList.querySelectorAll("[data-action=delete]").forEach((el) => {
    el.addEventListener("click", async () => {
      const id = el.closest(".task-card").dataset.id;
      await window.tasks.delete(id);
      loadTasks();
    });
  });
}

function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

document.getElementById("btnAdd").addEventListener("click", () => {
  formPanel.style.display = "block";
  inputTitle.value = "";
  inputDesc.value = "";
  inputTitle.focus();
});

document.getElementById("btnCancel").addEventListener("click", () => {
  formPanel.style.display = "none";
});

document.getElementById("btnSave").addEventListener("click", async () => {
  const title = inputTitle.value.trim();
  if (!title) return;
  const id = "task-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  await window.tasks.create({
    id,
    title,
    description: inputDesc.value.trim(),
  });
  formPanel.style.display = "none";
  loadTasks();
});

loadTasks();
