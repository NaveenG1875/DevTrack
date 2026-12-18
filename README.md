# DevTrack – Developer Task Management System

DevTrack is a full-stack MERN dashboard for tracking developer tasks. It stores tasks in MongoDB and lets you create, edit, delete, search, filter and update the status of tasks from a clean, responsive interface.

## Problem Statement

Developers juggle bug fixes, features and reviews, and scattered notes make it easy to lose track of what is pending, in progress or done. DevTrack gives one place to capture tasks, see progress at a glance and find any task quickly.

## Features

- Dashboard with total, pending, in-progress and completed counts
- Create tasks with title, description, priority (Low / Medium / High) and due date
- View, edit and delete tasks (delete asks for confirmation)
- Change task status (Pending / In Progress / Completed) straight from the list
- Search by title; filter by status and priority
- Overdue highlighting, loading spinners, error messages, success toasts and an empty state
- Responsive layout for desktop and mobile

## Technology Stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite, JavaScript, CSS, Axios |
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB (local) |
| Tooling | npm, Git, Node's built-in test runner |

## Architecture

```mermaid
flowchart LR
  UI[React client<br/>pages + components] -->|Axios services| API[Express routes]
  API --> MW[Validation middleware]
  MW --> C[Controllers]
  C --> M[Mongoose Task model]
  M --> DB[(MongoDB)]
  C -. errors .-> EH[Central error handler]
```

## Folder Structure

```
devtrack/
  client/
    src/
      components/   reusable UI (Sidebar, TaskModal, TaskCard, Filters, ...)
      pages/        Dashboard.jsx, Tasks.jsx
      services/     api.js (Axios instance), taskService.js
      App.jsx  main.jsx  index.css  constants.js
    package.json
  server/
    config/         db.js (MongoDB connection)
    models/         Task.js
    controllers/    taskController.js
    routes/         taskRoutes.js
    middleware/     errorHandler.js, validateTask.js, validateObjectId.js
    tests/          tasks.test.js
    app.js  server.js  package.json
  .env.example  .gitignore  README.md
```

## Installation

Prerequisites: Node.js 18+ (developed on Node 22), npm, and MongoDB running locally.

```bash
cd server && npm install
cd ../client && npm install
```

## Environment Setup

Copy `.env.example` to `server/.env` and adjust if needed:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/devtrack
CLIENT_URL=http://localhost:5173
```

PowerShell: `Copy-Item .env.example server\.env`

The client talks to `http://localhost:5000/api` by default. To change it, create `client/.env` with `VITE_API_URL=<your url>`.

## Running the App

1. Start MongoDB (e.g. the `mongod` service or `mongod` in a terminal).
2. Backend: `cd server && npm run dev` (or `npm start`) → http://localhost:5000
3. Frontend: `cd client && npm run dev` → http://localhost:5173

Production build of the frontend: `cd client && npm run build`.

## API Documentation

Base URL: `http://localhost:5000/api`. Success responses look like `{ "success": true, "data": ... }`; errors look like `{ "success": false, "message": "..." }`.

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | `/tasks` | List tasks, newest first. Optional query: `search` (title), `status`, `priority` | 200 |
| GET | `/tasks/:id` | Get one task | 200 |
| POST | `/tasks` | Create a task (`title` required) | 201 |
| PUT | `/tasks/:id` | Update any of the task fields | 200 |
| DELETE | `/tasks/:id` | Delete a task | 200 |
| GET | `/health` | Health check | 200 |

Task fields: `title` (3–100 chars), `description` (max 500), `priority` (`Low` / `Medium` / `High`, default Medium), `status` (`Pending` / `In Progress` / `Completed`, default Pending), `dueDate` (optional), plus `createdAt` and `updatedAt`.

Error codes: `400` invalid input, malformed JSON or invalid ID · `404` task or route not found · `503` database unavailable · `500` unexpected error.

## Testing

Automated backend tests cover create, list, search/filter, get, edit, status update, delete, validation errors, invalid IDs and missing tasks. They need a running MongoDB and use a separate `devtrack_test` database (dropped afterwards).

```bash
cd server
npm test
```

Use `MONGODB_TEST_URI` to point the tests at another database.

### Manual UI checklist

- [ ] Dashboard counts update after creating, changing status and deleting
- [ ] New task: empty or short title shows an error; valid task appears in the list
- [ ] Edit task changes values; Cancel / Esc closes without saving
- [ ] Delete shows confirmation; "Keep task" cancels, "Delete task" removes it
- [ ] Status dropdown on a task updates it and shows a toast
- [ ] Search by title and status/priority filters work together; "Clear filters" resets
- [ ] With no tasks, the empty state and "Create your first task" button appear
- [ ] Stop the backend: an error message with "Try again" appears
- [ ] Narrow the window below 860px: layout stacks and remains usable

## Known Limitations

- No authentication; all tasks are shared
- No pagination (all matching tasks are loaded)
- Frontend has no automated tests (manual checklist above)
- Fonts load from Google Fonts; offline, a system font is used
- Due-date overdue check uses the browser's local date

## Screenshots

Add screenshots to a `docs/screenshots/` folder and reference them here:

```md
![Dashboard](docs/screenshots/dashboard.png)
![Task list](docs/screenshots/tasks.png)
![Create task modal](docs/screenshots/create-task.png)
```

Suggested shots: dashboard with data, task list with filters, create/edit modal, delete confirmation, empty state, mobile view.

## Code0 AI Development Experience

> **Template – to be completed by the author.** Nothing below describes real Code0 usage until you fill it in after using the Code0 VS Code extension.

Describe 3–5 activities. For each one, use this format:

### Activity 1: _[short title, e.g. "Add due-date validation"]_

- **Activity:** What task were you working on?
- **AI assistance:** What did Code0 suggest or generate? Which prompts did you use?
- **Independent verification:** How did you check the result (running tests, reading the code, manual testing, comparing with docs)?
- **Outcome:** What changed in the project? What did you accept, modify or reject, and what did you learn?

### Activity 2: _[title]_
(same four points)

### Activity 3: _[title]_
(same four points)

_Add Activities 4 and 5 if you have them._
