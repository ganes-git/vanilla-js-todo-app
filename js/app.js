// State variables to hold tasks array and active filter selection
let tasks = [];
let currentFilter = 'all';

// DOM element references from index.html
const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const taskCountElement = document.getElementById('task-count');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const filterButtons = document.querySelectorAll('.filter-btn');

// Load tasks from window.localStorage on page startup
function loadTasks() {
  const storedTasks = window.localStorage.getItem('tasks');
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  } else {
    tasks = [];
  }
  renderTasks(currentFilter);
}

// Save the current tasks list back to window.localStorage
function saveTasks() {
  const jsonString = JSON.stringify(tasks);
  window.localStorage.setItem('tasks', jsonString);
}

// Create and add a new task to the array
function addTask() {
  const textValue = todoInput.value.trim();
  // If the input is empty or just spaces, do nothing and refocus
  if (textValue === '') {
    todoInput.focus();
    return;
  }
  const newTask = {
    id: Date.now(),
    text: textValue,
    completed: false
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks(currentFilter);
  todoInput.value = ''; // Reset input field
}

// Flip the completed status of a specific task by its ID
function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks(currentFilter);
  }
}

// Remove a specific task from the list by its ID
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks(currentFilter);
}

// Remove all tasks from the list that are already completed
function clearCompleted() {
  tasks = tasks.filter(t => t.completed === false);
  saveTasks();
  renderTasks(currentFilter);
}

// Calculate active tasks remaining and update the UI display text
function updateTaskCount() {
  const activeTasks = tasks.filter(t => !t.completed);
  const count = activeTasks.length;
  if (count === 1) {
    taskCountElement.textContent = '1 task remaining';
  } else {
    taskCountElement.textContent = `${count} tasks remaining`;
  }
}

// Return only the tasks that match the selected filter category
function getFilteredTasks(filter) {
  if (filter === 'active') {
    return tasks.filter(t => !t.completed);
  } else if (filter === 'completed') {
    return tasks.filter(t => t.completed);
  }
  return tasks;
}

// Build and return the HTML list item element (li) for a given task
function createTaskElement(task) {
  const li = document.createElement('li');
  li.dataset.id = task.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.setAttribute('aria-label', 'Mark task as complete');

  const span = document.createElement('span');
  span.textContent = task.text;
  if (task.completed) {
    span.classList.add('done');
  }

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.setAttribute('aria-label', 'Delete task: ' + task.text);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

// Clear all the list item children from the #todo-list element
function clearTodoList() {
  while (todoList.firstChild) {
    todoList.removeChild(todoList.firstChild);
  }
}

// Filter, build, and render all task elements in the UI list
function renderTasks(filter = 'all') {
  clearTodoList();
  const filtered = getFilteredTasks(filter);
  filtered.forEach(task => {
    const li = createTaskElement(task);
    todoList.appendChild(li);
  });
  updateTaskCount();
}

// Setup event listeners for the three filter buttons
function setupFilterListeners() {
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      currentFilter = button.dataset.filter;
      renderTasks(currentFilter);
    });
  });
}

// Attach event listeners for todo inputs and buttons
function initialize() {
  addButton.addEventListener('click', addTask);
  
  todoInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      addTask();
    }
  });

  todoList.addEventListener('click', function(e) {
    const li = e.target.closest('li');
    if (!li) return;
    const id = Number(li.dataset.id);
    if (e.target.type === 'checkbox') {
      toggleTask(id);
    }
    if (e.target.tagName === 'BUTTON') {
      deleteTask(id);
    }
  });

  clearCompletedBtn.addEventListener('click', clearCompleted);
  setupFilterListeners();
  loadTasks();
}

// Run the application initialization
initialize();
