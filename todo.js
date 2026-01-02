// todo.js

const fs = require('fs');
const file = 'tasks.json';

// Load tasks from file
function loadTasks() {
  if (!fs.existsSync(file)) return [];
  const data = fs.readFileSync(file, 'utf8');
  return JSON.parse(data);
}

// Save tasks to file
function saveTasks(tasks) {
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));
}

// Add a new task
function addTask(task) {
  const tasks = loadTasks();
  tasks.push({ task, done: false });
  saveTasks(tasks);
  console.log(`✅ Added: "${task}"`);
}

// List all tasks
function listTasks() {
  const tasks = loadTasks();
  if (tasks.length === 0) return console.log('📭 No tasks found.');
  tasks.forEach((t, i) => {
    const status = t.done ? '✔️' : '❌';
    console.log(`${i + 1}. ${status} ${t.task}`);
  });
}

// Delete a task
function deleteTask(index) {
  const tasks = loadTasks();
  if (index < 1 || index > tasks.length) {
    return console.log('⚠️ Invalid task number.');
  }
  const removed = tasks.splice(index - 1, 1);
  saveTasks(tasks);
  console.log(`🗑️ Deleted: "${removed[0].task}"`);
}

// Command-line interface
const [,, command, ...args] = process.argv;

switch (command) {
  case 'add':
    addTask(args.join(' '));
    break;
  case 'list':
    listTasks();
    break;
  case 'delete':
    deleteTask(parseInt(args[0]));
    break;
  default:
    console.log('Usage:');
    console.log('  node todo.js add "Task description"');
    console.log('  node todo.js list');
    console.log('  node todo.js delete <task_number>');
}
