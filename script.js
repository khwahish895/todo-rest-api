const apiUrl = "https://jsonplaceholder.typicode.com/todos?_limit=5";
const list = document.getElementById("todoList");

// GET todos
fetch(apiUrl)
  .then(res => res.json())
  .then(data => {
    data.forEach(todo => {
      const li = document.createElement("li"); // ✅ fixed
      li.textContent = todo.title;
      list.appendChild(li);
    });
  });

// ADD todo
function addTodo() {
  const input = document.getElementById("todoInput");
  const title = input.value.trim();

  if (title === "") {
    alert("Enter task");
    return;
  }

  fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      completed: false
    })
  })
    .then(res => res.json())
    .then(todo => {
      const li = document.createElement("li");
      li.textContent = todo.title;
      list.appendChild(li);
      input.value = "";
    });
}
