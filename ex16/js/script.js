const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const btnClearDone = document.getElementById("btn-clear-done");

let tasks = [];
let nextId = 1;

function updateCounter() {
    let remaining = 0;
    let completed = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completed++;
        } else {
            remaining++;
        }
    }

    todoCount.textContent = "Còn " + remaining + " việc chưa hoàn thành";
    btnClearDone.hidden = completed === 0;
}

function renderTasks() {
    todoList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];

        const li = document.createElement("li");
        li.className = task.completed ? "todo-item is-completed" : "todo-item";

        const label = document.createElement("label");
        label.className = "todo-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "o-kiem";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", function () {
            toggleTask(task.id);
        });

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = task.title;

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete";
        deleteBtn.textContent = "Xoá";
        deleteBtn.setAttribute("aria-label", "Xoá việc: " + task.title);
        deleteBtn.addEventListener("click", function () {
            deleteTask(task.id);
        });

        li.appendChild(label);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    }

    updateCounter();
}

function addTask() {
    const title = todoInput.value.trim();
    if (title === "") {
        todoInput.focus();
        return;
    }

    tasks.push({
        id: nextId,
        title: title,
        completed: false
    });
    nextId++;

    todoInput.value = "";
    todoInput.focus();
    renderTasks();
}

function toggleTask(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });
    renderTasks();
}

function clearDoneTasks() {
    tasks = tasks.filter(function (task) {
        return !task.completed;
    });
    renderTasks();
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask();
});

btnClearDone.addEventListener("click", clearDoneTasks);

renderTasks();
