# Modular Task Manager

## Project Summary

This project is a small, modular **Task Manager** application built using vanilla JavaScript, focusing on modern web development concepts like **ES Modules**, **Classes**, and **Local Storage Persistence**.

### Core Features:
* **Persistence:** Tasks are stored using the browser's `localStorage` and persist across page refreshes.
* **Modularity:** The codebase is split into dedicated modules (`Task.js`, `store.js`, `view.js`, `utils.js`, `app.js`) for clear separation of concerns.
* **Security:** User input is sanitized using `escapeHTML` to prevent Cross-Site Scripting (XSS).
* **Task Management:** Add tasks with optional deadlines, toggle completion, edit via double-click, delete individual tasks, and clear all completed tasks.
* **Filtering and Search:** Filter tasks by all, active, or completed; includes text search with match counts.
* **Overdue Detection:** Tasks with deadlines are styled as overdue if unfinished and past due, with dynamic deadline text (e.g., "Due in 2 days" or "Overdue by 1 hour").

---

## Docker

- **Build Command**: `docker build -t marshanjami/task-manager-app:lab .`
- **Run Command**: `docker run --rm -p 8080:80 marshanjami/task-manager-app:lab`
- **Access App**: Open `http://localhost:8080` in your browser
- **Tag Command**: `docker tag marshanjami/task-manager-app:lab marshanjami/task-manager-app:latest`
- **Push Command (lab)**: `docker push marshanjami/task-manager-app:lab`
- **Push Command (latest)**: `docker push marshanjami/task-manager-app:latest`


