(function () {
  const todoForm = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const todoList = document.getElementById("todoList");
  const todoCount = document.getElementById("todoCount");

  let tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
  ];
  let nextId = 4;

  function updateCounter() {
    const remaining = tasks.filter(function (t) {
      return !t.done;
    }).length;
    todoCount.textContent = "Còn " + remaining + " việc chưa hoàn thành";
  }

  function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach(function (task) {
      const li = document.createElement("li");
      li.className = "todo-item" + (task.done ? " done" : "");

      const label = document.createElement("label");
      label.className = "todo-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "todo-checkbox";
      checkbox.checked = task.done;
      checkbox.addEventListener("change", function () {
        task.done = checkbox.checked;
        li.classList.toggle("done", task.done);
        updateCounter();
      });

      const span = document.createElement("span");
      span.className = "todo-text";
      span.textContent = task.text;

      label.appendChild(checkbox);
      label.appendChild(span);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-delete";
      delBtn.textContent = "Xoá";
      delBtn.addEventListener("click", function () {
        tasks = tasks.filter(function (item) {
          return item.id !== task.id;
        });
        renderTasks();
      });

      li.appendChild(label);
      li.appendChild(delBtn);
      todoList.appendChild(li);
    });

    updateCounter();
  }

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;

    tasks.push({ id: nextId++, text: text, done: false });
    todoInput.value = "";
    todoInput.focus();
    renderTasks();
  });

  renderTasks();
})();
