//Todo app

// Default Tasks

let tasks = [
  {
    id: 1,
    text: "Wake up early",
    completed: false,
  },

  {
    id: 2,
    text: "Practice coding for 1 hour",
    completed: true,
  },

  {
    id: 3,
    text: "15 minutes exercise",
    completed: false,
  },

  {
    id: 4,
    text: "Study JavaScript interview questions",
    completed: true,
  },

  {
    id: 5,
    text: "Practice communication skills",
    completed: false,
  },

  {
    id: 6,
    text: "Watch one technical tutorial",
    completed: true,
  },
];

// Adding tasks

function addTask() {
  const taskInput = document.getElementById("taskInput");

  const errorMessage = document.getElementById("errorMessage");

  const taskText = taskInput.value.trim();

  // Validation

  if (taskText === "") {
    errorMessage.innerText = "Please enter a todo!";

    return;
  }

  // Clear error

  errorMessage.innerText = "";

  // Create task object

  const task = {
    id: Date.now(),

    text: taskText,

    completed: false,
  };

  // Add task
  tasks.push(task);
  taskInput.value = "";
  renderTasks(tasks);
}
// showing Task list rendering
function renderTasks(taskArray) {
  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  taskArray.forEach((task) => {
    const taskDiv = document.createElement("div");

    taskDiv.classList.add("task-item");

    // Completed style

    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    taskDiv.innerHTML = `

      <div class="left">
<input
          type="checkbox"
          class="check-btn"
          ${task.completed ? "checked" : ""}
          onchange="toggleTask(${task.id})"
        >

        <span class="task-text">
          ${task.text}
        </span>

      </div>

      <div class="actions">

        ${task.completed
        ? `
          <button
            class="undo-btn"
            onclick="toggleTask(${task.id})"
          >
            <i class="fa-solid fa-rotate-left"></i>
            Undo
          </button>
          `
        : ""
      }

        <button
          class="edit-btn"
          onclick="editTask(${task.id})"
        >
          <i class="fa-solid fa-pen"></i>
          Edit
        </button>

        <button
          class="delete-btn"
          onclick="deleteTask(${task.id})"
        >
          <i class="fa-solid fa-trash"></i>
          Delete
        </button>

      </div>
    `;

    taskList.appendChild(taskDiv);
  });

  // Update footer

  updateCounts();
}

// ================================
// TOGGLE TASK
// ================================

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.completed = !task.completed;
    }

    return task;
  });

  renderTasks(tasks);
}

//edit tasks
function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  const updatedTask = prompt("Edit your task:", task.text);

  // Validation

  if (updatedTask === null || updatedTask.trim() === "") {
    return;
  }

  // Update task

  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.text = updatedTask.trim();
    }

    return task;
  });

  renderTasks(tasks);
}

// delete task
function deleteTask(id) {
  const confirmDelete = confirm("Are you sure you want to delete this task?");

  if (!confirmDelete) {
    return;
  }

  tasks = tasks.filter((task) => task.id !== id);

  renderTasks(tasks);
}

// Filter or search
function filterTasks(type) {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach((button) => {
    button.classList.remove("active");
  });

  event.target.classList.add("active");

  // All tasks

  if (type === "all") {
    renderTasks(tasks);
  }

  // Completed tasks
  else if (type === "completed") {
    const completedTasks = tasks.filter((task) => task.completed);

    renderTasks(completedTasks);
  }

  // Pending tasks
  else if (type === "pending") {
    const pendingTasks = tasks.filter((task) => !task.completed);

    renderTasks(pendingTasks);
  }
}

// update counts

function updateCounts() {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const pending = total - completed;

  document.getElementById("totalTasks").innerText = `Total Tasks: ${total}`;

  document.getElementById("completedTasks").innerText =
    `Completed: ${completed}`;

  document.getElementById("pendingTasks").innerText = `Pending: ${pending}`;
}
// search tasks
function searchTask() {
  const searchValue = document
    .getElementById("searchInput")
    .value.toLowerCase();

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchValue),
  );

  renderTasks(filteredTasks);
}

//clear Input
function clearInput() {
  document.getElementById("searchInput").value = "";

  document.getElementById("searchInput").focus();

  renderTasks(tasks);
}

renderTasks(tasks);
