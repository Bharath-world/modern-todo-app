const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('.filter-btn');
const taskCounter = document.getElementById('taskCounter');
const themeToggle = document.getElementById('themeToggle');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all';
let darkMode = localStorage.getItem('darkMode') === 'true';

if (darkMode) {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

function renderTasks() {
  taskList.innerHTML = '';
  const filtered = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');

    const left = document.createElement('div');
    left.className = 'task-left';

    const checkBtn = document.createElement('div');
    checkBtn.className = 'check-btn' + (task.completed ? ' checked' : '');
    checkBtn.innerHTML = task.completed ? '✔' : '';
    checkBtn.addEventListener('click', () => toggleTask(index));

    const span = document.createElement('span');
    span.textContent = task.text;

    left.appendChild(checkBtn);
    left.appendChild(span);

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(left);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });

  taskCounter.textContent = `${tasks.filter(t => !t.completed).length} tasks left`;
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = '';
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    renderTasks();
  });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  darkMode = document.body.classList.contains('dark');
  themeToggle.textContent = darkMode ? '☀️' : '🌙';
  localStorage.setItem('darkMode', darkMode);
});

renderTasks();
