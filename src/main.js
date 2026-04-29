import { createStore } from "redux";
import taskReducer from "./taskReducer";

const store = createStore(taskReducer);

store.subscribe(() => {
  console.log(store.getState());
  renderTasks();
});

const taskLabel = document.querySelector("#taskLabel");
const taskName = document.querySelector("#taskName");

const addTaskBtn = document.querySelector("#addTaskBtn");

const taskId = document.querySelector("#taskId");
const removeTaskBtn = document.querySelector("#removeTaskBtn");

const taskListContainer = document.querySelector("#taskListContainer");
const totalTaskContainer = document.querySelector("#totalTaskContainer");

addTaskBtn.addEventListener("click", () => {
  if (!taskLabel.value || !taskName.value) return;
  const nextId = Math.max(...store.getState().tasks.map((t) => t.id), 0) + 1;
  const task = {
    id: nextId,
    label: taskLabel.value,
    name: taskName.value,
    completed: false,
  };

  store.dispatch({ type: "ADD_TASK", payload: task });
  taskLabel.value = "";
  taskName.value = "";
});

removeTaskBtn.addEventListener("click", () => {
  const idToRemove = Number(taskId.value);
  store.dispatch({ type: "REMOVE_TASK", payload: idToRemove });
  taskId.value = "";
});

const renderTasks = () => {
  const state = store.getState();
  taskListContainer.innerHTML = "";

  state.tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center gap-2";
    // li.textContent = `${task.id}. ${task.label}: ${task.name}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      store.dispatch({ type: "TOGGLE_TASK", payload: task.id });
    });

    const text = document.createElement("span");
    text.textContent = `${task.id}. ${task.label}: ${task.name} ${task.completed ? ":Completed" : ""}`;

    li.appendChild(checkbox);
    li.appendChild(text);
    taskListContainer.appendChild(li);
  });

  totalTaskContainer.textContent = `Total Tasks: ${state.totalTasks}`;
};

renderTasks();
