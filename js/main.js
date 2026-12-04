import { fetchTodos } from "./api.js";
import {
    showLoading,
    showError,
    showFormMessage,
    renderTodos,
    renderCount,
    getTodoList,
    getTodoInput,
    getTodoForm
} from "./ui.js";

let todos = [];
function updateUI() {
    renderTodos(todos);
    renderCount(todos);
}
async function loadTodos() {
    showLoading();

    try {
        todos = await fetchTodos();
        updateUI();
    } catch (error) {
        showError();
    }
}
getTodoForm().addEventListener("submit", function (event) {
    event.preventDefault();

    const input = getTodoInput();
    const title = input.value.trim();

    if (title === "") {
        showFormMessage("Please enter a task!");
        return;
    }

    todos.unshift({
        id: Date.now(),
        title: title,
        completed: false
    });
    
    input.value = "";
    showFormMessage("");
    updateUI();
});

getTodoList().addEventListener("click", function (event) {
    const button = event.target;

    if (button.tagName !== "BUTTON") return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "complete") {
        todos = todos.map(function (todo) {
            if (todo.id === id) {
                return {
                    ...todo,
                    completed: !todo.completed
                };
            }

            return todo;
        });
    }

    if (action === "delete") {
        todos = todos.filter(function (todo) {
            return todo.id !== id;
        });
    }
    updateUI();
});
loadTodos();