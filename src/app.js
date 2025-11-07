// src/app.js
import { TimedTask } from './Task.js';
import { loadTasks, saveTasks } from './store.js';
import { renderTasks, updateCounts, updateSearchCount, applyFilterStyles } from './view.js';
import { uid } from './utils.js';

let tasks = loadTasks();
let filter = 'all';
let searchQuery = '';
let editingTaskId = null;

const els = {
  form: document.getElementById('taskForm'),
  input: document.getElementById('taskInput'),
  deadlineInput: document.getElementById('deadlineInput'),
  searchInput: document.getElementById('searchInput'),
  searchCount: document.getElementById('searchCount'),
  list: document.getElementById('taskList'),
  counts: document.getElementById('counts'),
  filterGroup: document.getElementById('filterGroup'),
  clearCompleted: document.getElementById('clearCompleted')
};

function render() {
  const matchCount = renderTasks(els.list, tasks, filter, searchQuery);
  updateCounts(els.counts, tasks);
  updateSearchCount(els.searchCount, matchCount, tasks.length, searchQuery);
  applyFilterStyles(els.filterGroup, filter);
  els.clearCompleted.disabled = !tasks.some(t => t.done);
}

function addTask(title, deadline) {
  const deadlineDate = deadline ? new Date(deadline) : null;
  const t = new TimedTask(uid(), title, false, deadlineDate);
  tasks.push(t);
  saveTasks(tasks);
  render();
}

function toggleTaskById(id) {
  const t = tasks.find(x => x.id === id);
  if (t) {
    t.toggle();
    saveTasks(tasks);
    render();
  }
}

function deleteTaskById(id) {
  tasks = tasks.filter(x => x.id !== id);
  saveTasks(tasks);
  render();
}

function updateTaskTitle(id, newTitle) {
  const t = tasks.find(x => x.id === id);
  if (t && newTitle.trim()) {
    t.title = newTitle.trim();
    saveTasks(tasks);
    render();
  }
}

function clearCompleted() {
  tasks = tasks.filter(x => !x.done);
  saveTasks(tasks);
  render();
}

// Initial render on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  render();
  els.input.focus();
  
  // Update overdue status every minute
  setInterval(() => {
    render();
  }, 60000);
});

// Add task
els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = els.input.value.trim();
  const deadline = els.deadlineInput.value;
  if (!title) return;
  addTask(title, deadline);
  els.form.reset();
  els.input.focus();
});

// Search input
els.searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  render();
});

// Delegated events on list - checkbox toggle
els.list.addEventListener('change', (e) => {
  const li = e.target.closest('li.task');
  if (!li) return;
  if (e.target.matches('input[type="checkbox"]')) {
    toggleTaskById(li.dataset.id);
  }
});

// Delegated events on list - delete and double-click edit
els.list.addEventListener('click', (e) => {
  const li = e.target.closest('li.task');
  if (!li) return;
  
  if (e.target.matches('button.delete')) {
    deleteTaskById(li.dataset.id);
  }
});

// Double-click to edit
els.list.addEventListener('dblclick', (e) => {
  const titleSpan = e.target.closest('.title');
  if (!titleSpan) return;
  
  const li = titleSpan.closest('li.task');
  if (!li || editingTaskId) return;
  
  editingTaskId = li.dataset.id;
  const originalText = titleSpan.textContent;
  
  titleSpan.contentEditable = 'true';
  titleSpan.classList.add('editing');
  titleSpan.focus();
  
  // Select all text
  const range = document.createRange();
  range.selectNodeContents(titleSpan);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  
  // Save on blur
  const saveEdit = () => {
    if (!editingTaskId) return;
    
    titleSpan.contentEditable = 'false';
    titleSpan.classList.remove('editing');
    
    const newText = titleSpan.textContent.trim();
    if (newText && newText !== originalText) {
      updateTaskTitle(editingTaskId, newText);
    } else {
      titleSpan.textContent = originalText;
    }
    
    editingTaskId = null;
  };
  
  titleSpan.addEventListener('blur', saveEdit, { once: true });
  
  // Save on Enter, cancel on Escape
  titleSpan.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      titleSpan.blur();
    } else if (e.key === 'Escape') {
      titleSpan.textContent = originalText;
      titleSpan.blur();
    }
  }, { once: true });
});

// Filters
els.filterGroup.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-filter]');
  if (!btn) return;
  filter = btn.dataset.filter;
  render();
});

// Clear completed
els.clearCompleted.addEventListener('click', clearCompleted);