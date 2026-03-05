//  Select element
const taskInput = document.getElementById("taskInput")
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const filter = document.getElementById('filter');

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Display tasks
function displayTasks(list = tasks) {
  taskList.innerHTML = '';

  if (list.length === 0) {
    taskList.innerHTML = '<p>No tasks available.</p>';
    return;
  }

  list.forEach((task, index) => {
    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task');
    if (task.completed) taskDiv.classList.add('completed');

    taskDiv.innerHTML = `
      <span>${task.name}</span>
      <div>
        <button onclick="toggleTask(${index})">✅</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(taskDiv);
  });
}

// Add new task
addTaskBtn.addEventListener('click', () => {
  const taskName = taskInput.value.trim();
  if (taskName === '') {
    alert('Please enter a task!');
    return;
  }

  tasks.push({ name: taskName, completed: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));
  taskInput.value = '';
  displayTasks();
});

// Toggle task completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  displayTasks();
}

// Delete a task
function deleteTask(index) {
  if (confirm('Delete this task?')) {
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    displayTasks();
  }
}

// Filter tasks
filter.addEventListener('change', () => {
  const selected = filter.value;
  if (selected === 'all') displayTasks();
  else if (selected === 'completed') {
    const completed = tasks.filter(t => t.completed);
    displayTasks(completed);
  } else {
    const pending = tasks.filter(t => !t.completed);
    displayTasks(pending);
  }
});

// Initial render
displayTasks();