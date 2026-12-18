# DevTrack – Developer Task Management System

A full-stack MERN application designed to help developers organize tasks, track progress and manage their daily development workflow through a clean, responsive dashboard.

**DevTrack** provides a centralized workspace to create, prioritize, update and monitor development tasks, making it easier to manage pending work and stay productive.


## Demo Video

A screen-recorded demonstration of DevTrack is included to showcase the application's interface and core functionality.

**Demo video:** [https://drive.google.com/file/d/1_SiJ7F_eSpzMTmOSD3VqSFYuAkSNoPFK/view?usp=sharing]

The demonstration covers:
- Dashboard overview and task statistics
- Creating a new task
- Viewing and editing task details

- Updating task status and priority
- Searching and filtering tasks
- Deleting a task

## Problem Statement

Developers often manage multiple activities such as bug fixes, feature development, code reviews and deadlines. Tracking these activities through scattered notes or basic tools can make it difficult to understand priorities and monitor progress.

DevTrack addresses this problem by providing a centralized task management system where developers can organize their work, track task status and monitor overall progress.

## Key Features

### Dashboard

- Overview of total, pending, in-progress and completed tasks.
- Quick visibility into development progress.
- Organized task management interface.

### Task Management

- Create tasks with a title, description, priority and due date.
- View detailed task information.
- Edit existing tasks.
- Delete tasks with confirmation.
- Update task status directly from the task list.

### Search and Filtering

- Search tasks by title.
- Filter tasks by status.
- Filter tasks by priority.
- Combine search and filters to find tasks quickly.

### User Experience

- Responsive layout for desktop and mobile screens.
- Loading indicators and empty states.
- Success notifications and error messages.
- Overdue task highlighting.
- Form validation and delete confirmation.

---

## Technology Stack

| Layer             | Technologies                       |
| ----------------- | ---------------------------------- |
| Frontend          | React.js 18, Vite, JavaScript, CSS |
| API Communication | Axios                              |
| Backend           | Node.js, Express.js                |
| Database          | MongoDB                            |
| ODM               | Mongoose                           |
| Testing           | Node.js built-in test runner       |
| Development Tools | VS Code, npm, Git, GitHub, Code0   |

---

## Application Architecture

DevTrack follows a structured client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Services]
    C --> D[Express.js REST API]
    D --> E[Validation Middleware]
    E --> F[Task Controllers]
    F --> G[Mongoose Task Model]
    G --> H[(MongoDB Database)]
    F --> I[Centralized Error Handler]
    I --> D
    D --> C
    C --> B
```

### Architecture Overview

1. **Frontend:** React provides the user interface and handles user interactions.
2. **API Communication:** Axios sends HTTP requests from the frontend to the backend.
3. **Backend:** Express.js handles API routes and application logic.
4. **Validation:** Middleware validates incoming data and task identifiers.
5. **Database:** Mongoose models interact with MongoDB to store and retrieve tasks.
6. **Error Handling:** Centralized error handling provides consistent API error responses.

---

## Project Structure

```text
DevTrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── constants.js
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── validateTask.js
│   │   └── validateObjectId.js
│   ├── tests/
│   │   └── tasks.test.js
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── .env.example
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js 18 or later
- npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NaveenG1875/DevTrack.git
cd DevTrack
```

### 2. Install Dependencies

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

You can use the root `.env.example` as a reference.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/devtrack
CLIENT_URL=http://localhost:5173
```

Make sure MongoDB is running locally before starting the application.

The frontend uses the following default API URL:

```text
http://localhost:5000/api
```

If you need to change it, configure `VITE_API_URL` in `client/.env`.

### 4. Start the Backend

Open a terminal:

```bash
cd server
npm run dev
```

Backend:

```text
http://localhost:5000
```

### 5. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use DevTrack.

---

## REST API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Task Endpoints

| HTTP Method | Endpoint     | Description             |
| ----------- | ------------ | ----------------------- |
| GET         | `/tasks`     | Retrieve all tasks      |
| GET         | `/tasks/:id` | Retrieve a task by ID   |
| POST        | `/tasks`     | Create a new task       |
| PUT         | `/tasks/:id` | Update an existing task |
| DELETE      | `/tasks/:id` | Delete a task           |
| GET         | `/health`    | Check API health        |

### Query Parameters

The task listing endpoint supports:

- `search` – Search tasks by title.
- `status` – Filter by task status.
- `priority` – Filter by priority.

Example:

```text
GET /api/tasks?status=Pending&priority=High
```

### Task Data Model

| Field       | Description                               |
| ----------- | ----------------------------------------- |
| title       | Task title (3–100 characters)             |
| description | Task description (maximum 500 characters) |
| priority    | Low, Medium or High                       |
| status      | Pending, In Progress or Completed         |
| dueDate     | Optional task deadline                    |
| createdAt   | Task creation timestamp                   |
| updatedAt   | Last update timestamp                     |

### API Response Format

Successful response:

```json
{
  "success": true,
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Error Handling

The application handles common API errors, including:

- `400` – Invalid input, malformed JSON or invalid ID.
- `404` – Task or route not found.
- `503` – Database unavailable.
- `500` – Unexpected server error.

---

## Testing

Backend automated tests are included to verify important task management operations.

### Run Backend Tests

```bash
cd server
npm test
```

The test suite covers:

- Task creation.
- Retrieving tasks.
- Searching and filtering.
- Retrieving an individual task.
- Updating task details.
- Updating task status.
- Deleting tasks.
- Validation errors.
- Invalid task IDs and missing tasks.

Tests use a separate `devtrack_test` MongoDB database. A MongoDB instance must be running.

To use a different test database, configure `MONGODB_TEST_URI`.

### Manual Testing Checklist

- [x] Create a new task.
- [x] Edit an existing task.
- [x] Delete a task and verify confirmation.
- [x] Change task status.
- [x] Verify dashboard counts after task updates.
- [x] Search tasks by title.
- [x] Apply status and priority filters.
- [x] Verify form validation.
- [x] Verify error handling when the backend is unavailable.
- [ ] Check responsiveness on desktop and mobile.

### Production Build

To build the frontend:

```bash
cd client
npm run build
```

---

## Known Limitations

- Authentication and user-specific task management are not implemented.
- Tasks are shared within the application.
- Pagination is not implemented; matching tasks are loaded together.
- Frontend automated tests are not currently included.
- Google Fonts requires an internet connection; system fonts are used as fallback.
- Overdue task detection uses the browser's local date.

---

## Code0 AI Development Experience

Code0 was used as an AI-assisted development tool during the development and improvement of DevTrack. It helped understand the existing codebase, improve frontend components and review application functionality.

### Activity 1: Application Understanding and Codebase Analysis

- **Development Task:** Understand the existing MERN application architecture, folder structure, frontend components, backend APIs and database interactions.
- **How Code0 Helped:** Used Code0 to analyze the existing codebase, explain the responsibilities of React components, Express routes, controllers and Mongoose models, and identify how data flows between the frontend and backend.
- **Independent Verification:** Reviewed the actual source files, traced API calls from the React frontend to the Express backend and checked the MongoDB model and database configuration.
- **Outcome:** Gained a clearer understanding of the complete application architecture and identified the components that could be improved without affecting existing functionality.

### Activity 2: Frontend Component Development and UI/UX Improvement

- **Development Task:** Improve the existing dashboard interface and create a more professional, modern and responsive user experience.
- **How Code0 Helped:** Used Code0 to improve React components, dashboard layout, navigation, task presentation, styling, spacing, typography and responsive design. It also helped refine the visual consistency of task status and priority indicators.
- **Independent Verification:** Ran the React application locally, reviewed the modified components, checked the dashboard and task management screens, and tested existing task operations to ensure the UI changes did not break functionality.
- **Outcome:** Improved the overall appearance and usability of DevTrack with a cleaner dashboard and a more consistent user interface while retaining the existing application features.

### Activity 3: Debugging, Validation and Testing

- **Development Task:** Review application functionality, identify potential errors and verify important task management workflows.
- **How Code0 Helped:** Used Code0 to inspect code, investigate potential frontend and backend issues, review validation and error-handling logic, and suggest improvements to the implementation.
- **Independent Verification:** Tested task creation, editing, deletion, status updates, searching and filtering. Reviewed API responses and validation behavior, and ran the available backend tests and frontend production build.
- **Outcome:** Improved confidence in the application's functionality, identified areas requiring attention and verified important application workflows before submission.

### Development Reflection

Code0 served as a development assistant for understanding the existing application, improving its interface and reviewing implementation issues. Its suggestions were evaluated against the existing codebase, and changes were independently reviewed and tested to ensure they met the application's requirements.


## Future Improvements

- User authentication and authorization.
- Individual user task workspaces.
- Pagination for large task collections.
- Task sorting and advanced filtering.
- Due-date reminders and notifications.
- Frontend automated testing.

---

## Author

**Naveen G**

GitHub: [NaveenG1875](https://github.com/NaveenG1875)

Project Repository: [DevTrack](https://github.com/NaveenG1875/DevTrack)

---

**Built with the MERN Stack | Developed with Code0 assistance**
