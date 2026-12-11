const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
const btnClearDone = document.getElementById("btn-clear-done");

let nextId = 4;
let tasks = [
    { id: 1, title: "Đọc chương HTML5 cơ bản", completed: true },
    { id: 2, title: "Làm bài tập CSS Grid", completed: false },
    { id: 3, title: "Quay video OBS nộp bài", completed: false },
];

function updateCounter() {
    const remaining = tasks.filter((task) => !task.completed).length;
    const completedCount = tasks.length - remaining;

    if (tasks.length === 0) {
        todoCount.textContent = "Chưa có công việc nào";
    } else if (remaining === 0) {
        todoCount.textContent = "Đã hoàn thành tất cả công việc!";
    } else {
        todoCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
    }

    btnClearDone.hidden = completedCount === 0;
}

function renderTasks() {
    todoList.textContent = "";

    if (tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "todo-empty";
        emptyItem.textContent = "Danh sách trống. Hãy thêm một công việc mới!";
        todoList.appendChild(emptyItem);
        updateCounter();
        return;
    }

    const fragment = document.createDocumentFragment();

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = task.completed ? "todo-item is-completed" : "todo-item";
        li.dataset.id = String(task.id);

        const label = document.createElement("label");
        label.className = "todo-label";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.action = "toggle";

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = task.title;

        label.append(checkbox, span);

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete";
        deleteBtn.dataset.action = "delete";
        deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.title}`);
        deleteBtn.textContent = "Xoá";

        li.append(label, deleteBtn);
        fragment.appendChild(li);
    });

    todoList.appendChild(fragment);
    updateCounter();
}

function addTask(rawTitle) {
    const title = rawTitle.trim();
    if (!title) {
        todoInput.focus();
        return;
    }

    tasks.push({
        id: nextId,
        title,
        completed: false,
    });
    nextId += 1;

    todoInput.value = "";
    todoInput.focus();
    renderTasks();
}

function toggleTask(taskId) {
    tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
});

todoList.addEventListener("change", (event) => {
    if (event.target.dataset.action !== "toggle") {
        return;
    }
    const item = event.target.closest(".todo-item");
    if (item) {
        toggleTask(Number(item.dataset.id));
    }
});

todoList.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest('[data-action="delete"]');
    if (!deleteBtn) {
        return;
    }
    const item = deleteBtn.closest(".todo-item");
    if (item) {
        deleteTask(Number(item.dataset.id));
    }
});

btnClearDone.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    renderTasks();
});

renderTasks();
