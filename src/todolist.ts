const TodoValue = document.querySelector(".todo-value") as HTMLInputElement;
const addTodo = document.querySelector(".add-todo") as HTMLButtonElement;
const clearTodos = document.querySelector(".clear-todos") as HTMLButtonElement;
const todoList = document.querySelector(".todoList") as HTMLUListElement;

interface Todo {
  id: string;
  title: string;
  isComplete: boolean;
}

let todos: Todo[] = JSON.parse(localStorage.getItem("todos") || "[]");


const handleSubmit = (event: Event): void => {
  event.preventDefault();
  const title = TodoValue.value.trim();
  if (!title) return;
  const newTodo: Todo = {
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


const addTodoToDom = (todo: Todo): void => {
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


const saveTodoInLocalStorage = (): void => {
  localStorage.setItem("todos", JSON.stringify(todos));
};


const removeTodo = (todoID: string): void => {
  todos = todos.filter((todo) => todo.id !== todoID);
  saveTodoInLocalStorage();
  todoList.innerHTML = "";
  todos.forEach((todo) => addTodoToDom(todo));
};


const handleClearTodos = (): void => {
  todos = [];
  todoList.innerHTML = "";
  saveTodoInLocalStorage();
};


addTodo.addEventListener("click", handleSubmit);

todos.forEach((todo) => addTodoToDom(todo));

clearTodos.addEventListener("click", handleClearTodos);
