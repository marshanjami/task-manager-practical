// src/view.js
import { escapeHTML } from './utils.js';

/**
 * Render the tasks into the provided <ul> element.
 * @param {HTMLUListElement} listEl
 * @param {Array} tasks
 * @param {'all'|'active'|'completed'} filter
 * @param {string} searchQuery
 */
export function renderTasks(listEl, tasks, filter, searchQuery = '') {
  // Filter by status
  let data = tasks.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  // Filter by search query
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    data = data.filter(t => t.title.toLowerCase().includes(query));
  }

  listEl.innerHTML = data.map(t => {
    const overdue = t.isOverdue ? t.isOverdue() : false;
    const deadlineText = t.getDeadlineText ? t.getDeadlineText() : '';
    
    return `
      <li class="task ${t.done ? 'done' : ''} ${overdue ? 'overdue' : ''}" data-id="${escapeHTML(t.id)}">
        <div class="left">
          <input type="checkbox" ${t.done ? 'checked' : ''} aria-label="Mark ${escapeHTML(t.title)} as ${t.done ? 'incomplete' : 'complete'}">
          <span class="title" contenteditable="false">${escapeHTML(t.title)}</span>
          ${deadlineText ? `<span class="deadline">${escapeHTML(deadlineText)}</span>` : ''}
        </div>
        <button class="delete" title="Delete task" aria-label="Delete task">✕</button>
      </li>
    `;
  }).join('');

  return data.length; // Return count of matching tasks
}

/**
 * Update counts text content.
 * @param {HTMLElement} countsEl
 * @param {Array} tasks
 */
export function updateCounts(countsEl, tasks) {
  const total = tasks.length;
  const active = tasks.filter(t => !t.done).length;
  const completed = tasks.filter(t => t.done).length;
  countsEl.textContent = `${total} total, ${active} active, ${completed} completed`;
}

/**
 * Update search count display.
 * @param {HTMLElement} searchCountEl
 * @param {number} matchCount
 * @param {number} totalCount
 * @param {string} query
 */
export function updateSearchCount(searchCountEl, matchCount, totalCount, query) {
  if (!query.trim()) {
    searchCountEl.textContent = '';
    return;
  }
  searchCountEl.textContent = `${matchCount} of ${totalCount} task${totalCount !== 1 ? 's' : ''} match`;
}

/**
 * Highlight the active filter button.
 * @param {HTMLElement} groupEl
 * @param {'all'|'active'|'completed'} filter
 */
export function applyFilterStyles(groupEl, filter) {
  const buttons = Array.from(groupEl.querySelectorAll('button[data-filter]'));
  buttons.forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}