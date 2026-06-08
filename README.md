# vanilla-js-todo-app

## 🔍 Project Overview
This project is a modern, single-page personal portfolio and interactive task manager built using pure vanilla web technologies. It showcases dynamic DOM manipulation, a custom responsive flex/grid CSS system, and robust state management.

> [!NOTE]
> This project was developed as a web development project/task given during an internship program.


## 🎯 Learning Objectives
- DOM manipulation with `createElement` and `textContent` (XSS-safe interface building)
- Event delegation pattern (single event listener on parent containers)
- CRUD operations in vanilla JS
- Data persistence with `window.localStorage`

## 📁 File Structure
```text
vanilla-js-todo-app/
├── .gitignore
├── README.md
├── index.html       ← Single page: Portfolio home + embedded To-Do app
├── css/
│   └── style.css    ← Custom glassmorphism dark-theme styling
└── js/
    └── app.js       ← Pure JavaScript state management logic
```

## 🚀 Live Demo
🔗 **Live Site:** [https://ganes-git.github.io/vanilla-js-todo-app/](https://ganes-git.github.io/vanilla-js-todo-app/)


## 🛠️ How to Run Locally
1. Clone this repository or download the source code.
2. In the project root directory, spin up a local development server:
   ```bash
   python -m http.server 8080
   ```
3. Open your browser and navigate to `http://localhost:8080`.

## 💾 How localStorage Is Used
The application implements state persistence via a Save/Load cycle:
1. **Load Phase (`loadTasks`)**:
   - On initial page load, the browser queries the key `'tasks'` from `window.localStorage`.
   - If present, the stored JSON string is parsed back into a JS array of objects. If empty, the tasks array is initialized as `[]`.
   - The view is then fully rendered via the `renderTasks()` method.
2. **Save Phase (`saveTasks`)**:
   - Every operation that mutates the `tasks` array (adding, toggling completion, deleting a task, or clearing completed tasks) invokes `saveTasks()`.
   - `saveTasks()` converts the task array to a JSON string using `JSON.stringify(tasks)` and writes it to `localStorage` under the key `'tasks'`.
