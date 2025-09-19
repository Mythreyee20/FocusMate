let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const taskList = document.getElementById('taskList');
const progressFill = document.getElementById('progressFill');

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleComplete(${index}, this)">
      <span class="${task.completed ? 'completed' : ''}">${task.name} - ${task.date}</span>
      <button onclick="deleteTask(${index})">Delete</button>
    `;
    taskList.appendChild(li);
  });
  updateProgress();
}

function addTask() {
  const taskInput = document.getElementById('taskInput').value;
  const taskDate = document.getElementById('taskDate').value;
  if(taskInput === '' || taskDate === '') return alert('Enter task and date');

  tasks.push({ name: taskInput, date: taskDate, completed: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));
  document.getElementById('taskInput').value = '';
  document.getElementById('taskDate').value = '';
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function toggleComplete(index, checkbox) {
  tasks[index].completed = checkbox.checked;
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function updateProgress() {
  const completedTasks = tasks.filter(t => t.completed).length;
  const percent = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  progressFill.style.width = percent + '%';
  progressFill.innerText = percent + '%';
}

// Reminder for today
function checkReminders() {
  const today = new Date().toISOString().split('T')[0];
  tasks.forEach(task => {
    if(task.date === today && !task.completed) {
      alert(`Reminder: "${task.name}" is due today!`);
    }
  });
}

renderTasks();
checkReminders();
