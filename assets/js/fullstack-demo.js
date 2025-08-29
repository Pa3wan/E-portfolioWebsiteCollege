// simple "fake backend" using localStorage
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const serverLog = document.getElementById("serverLog");

function logServer(message) {
  const p = document.createElement("p");
  p.textContent = message;
  serverLog.appendChild(p);
}

// Load existing tasks
document.addEventListener("DOMContentLoaded", () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(addTaskToDOM);
});

taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  // simulate sending request
  logServer("Request: Add new task → " + taskText);

  setTimeout(() => {
    // fake server save
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = { id: Date.now(), text: taskText, done: false };
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // respond back
    logServer("Response: Task saved (" + taskText + ")");
    addTaskToDOM(task);
  }, 500);

  taskInput.value = "";
});

function addTaskToDOM(task) {
  const li = document.createElement("li");
  li.textContent = task.text;
  if (task.done) li.style.textDecoration = "line-through";

  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = task.done ? "Undo" : "Done";
  toggleBtn.addEventListener("click", () => toggleTask(task.id));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteTask(task.id));

  li.append(" ", toggleBtn, " ", deleteBtn);
  taskList.appendChild(li);
}

function toggleTask(id) {
  logServer("Request: Toggle task " + id);
  setTimeout(() => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.map(t => {
      if (t.id === id) t.done = !t.done;
      return t;
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskList.innerHTML = "";
    tasks.forEach(addTaskToDOM);
    logServer("Response: Task updated " + id);
  }, 400);
}

function deleteTask(id) {
  logServer("Request: Delete task " + id);
  setTimeout(() => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskList.innerHTML = "";
    tasks.forEach(addTaskToDOM);
    logServer("Response: Task deleted " + id);
  }, 400);
}
