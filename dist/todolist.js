"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const TodoValue = document.querySelector(".todo-value");
const addTodo = document.querySelector(".add-todo");
const clearTodos = document.querySelector(".clear-todos");
const todoList = document.querySelector(".todoList");
let todos = JSON.parse(localStorage.getItem("todos") || "[]");
const handleSubmit = (event) => {
    event.preventDefault();
    const title = TodoValue.value.trim();
    if (!title)
        return;
    const newTodo = {
        id: crypto.randomUUID(),
        title,
        isComplete: false,
    };
    todos.push(newTodo);
    addTodoToDom(newTodo);
    saveTodoInLocalStorage();
    TodoValue.value = "";
    TodoValue.focus();
};
const addTodoToDom = (todo) => {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    const title = document.createElement("span");
    title.textContent = todo.title;
    const icon = document.createElement("span");
    icon.classList.add("icon");
    const deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fas", "fa-trash");
    deleteIcon.addEventListener("click", () => {
        removeTodo(todo.id);
    });
    icon.append(deleteIcon);
    li.append(title, icon);
    todoList.append(li);
};
const saveTodoInLocalStorage = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
};
const removeTodo = (todoID) => {
    todos = todos.filter((todo) => todo.id !== todoID);
    saveTodoInLocalStorage();
    todoList.innerHTML = "";
    todos.forEach((todo) => addTodoToDom(todo));
};
const handleClearTodos = () => {
    todos = [];
    todoList.innerHTML = "";
    saveTodoInLocalStorage();
};
addTodo.addEventListener("click", handleSubmit);
todos.forEach((todo) => addTodoToDom(todo));
clearTodos.addEventListener("click", handleClearTodos);
//# sourceMappingURL=todolist.js.map