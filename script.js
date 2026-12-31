let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function makeButton(label, onClick) {
  const button = document.createElement("button");
  button.textContent = label;
  button.onclick = onClick;
  return button;
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (
      filter === "completed" && !task.completed ||
      filter === "pending" && task.completed
    ) return;

    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    // textContent shows the task exactly as typed, so HTML in it never runs
    const text = document.createElement("span");
    text.textContent = task.text;
    text.onclick = () => toggleTask(index);

    const actions = document.createElement("div");
    actions.className = "actions";
    actions.append(
      makeButton("Edit", () => editTask(index)),
      makeButton("Delete", () => deleteTask(index))
    );

    li.append(text, actions);
    taskList.appendChild(li);
  });

  saveTasks();
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() === "") return alert("Task cannot be empty");

  tasks.push({ text: input.value, completed: false });
  input.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function filterTasks(type) {
  renderTasks(type);
}

renderTasks();
