const todoList = document.getElementById("todo-list");
const statusMessage = document.getElementById("status-message");
const taskCount = document.getElementById("task-count");
const formMessage = document.getElementById("form-message");

export function showLoading() {
    statusMessage.textContent = "Loading tasks...";
}
export function showError() {
    statusMessage.textContent = "Could not load tasks.";
}
export function showFormMessage(message) {
    formMessage.textContent = message;
}
export function renderTodos(todos) {
    todoList.innerHTML = "";
    if (todos.length === 0) {
        statusMessage.textContent = "No tasks available. Add a new task!";
        return;
    }
    statusMessage.textContent = "";

    todos.forEach(function (todo) {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }
        const title = document.createElement("span");
        title.className = "todo-title";
        title.textContent = todo.title;

        const completeButton = document.createElement("button");
        completeButton.dataset.action = "complete";
        completeButton.dataset.id = todo.id;
        completeButton.className = "complete-btn";
        completeButton.textContent = todo.completed ? "Undo" : "Complete";

        const deleteButton = document.createElement("button");
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = todo.id;
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        li.append(title, completeButton, deleteButton);
        todoList.appendChild(li);
    });
}
export function renderCount(todos) {
    const completed = todos.filter(todo => todo.completed).length;
    taskCount.textContent = completed + " of " + todos.length + " completed";
}
export function getTodoList() {
    return todoList;
}
export function getTodoInput() {
    return document.getElementById("todo-input");
}
export function getTodoForm() {
    return document.getElementById("todo-form");
}