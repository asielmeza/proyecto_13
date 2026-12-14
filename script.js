const form = document.getElementById("form");
const input = document.getElementById("input");
const taskList = document.getElementById("tasks-list");
const template = document.getElementById("template").content;
const fragment = document.createDocumentFragment();

let tasks = {};

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }
  printTasks();
});

taskList.addEventListener("click", (event) => {
  btnAction(event);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  setTasks();
});

const setTasks = () => {
  if (input.value.trim() === "") {
    alert("Escribe una tarea antes de agregarla");
    input.focus();
    return;
  }

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    state: false,
  };

  tasks[task.id] = task;
  form.reset();
  input.focus();
  printTasks();
};

const printTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `
      <div class="alert"><span>No hay tareas pendientes</span></div>
    `;
    return;
  }

  taskList.innerHTML = "";

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);

    clone.querySelector("p").textContent = task.text;
    clone.querySelector(".task_undo-icon").dataset.id = task.id;
    clone.querySelector(".task_check-icon").dataset.id = task.id;
    clone.querySelector(".task_trash-icon").dataset.id = task.id;

    // El template ya viene en amarillo; solo se cambia si está completada
    if (task.state) {
      clone.querySelector(".task_main").classList.replace("yellow", "green");
      clone.querySelector(".task_check-icon").classList.replace("d-block", "d-none");
      clone.querySelector(".task_undo-icon").classList.replace("d-none", "d-block");
      clone.querySelector("p").classList.add("line-through");
    }

    fragment.appendChild(clone);
  });

  taskList.appendChild(fragment);
};

const btnAction = (e) => {
  const checkBtn = e.target.closest(".task_check-icon");
  const undoBtn = e.target.closest(".task_undo-icon");
  const trashBtn = e.target.closest(".task_trash-icon");

  if (checkBtn) {
    tasks[checkBtn.dataset.id].state = true;
    printTasks();
  }
  if (undoBtn) {
    tasks[undoBtn.dataset.id].state = false;
    printTasks();
  }
  if (trashBtn) {
    delete tasks[trashBtn.dataset.id];
    printTasks();
  }
  e.stopPropagation();
};