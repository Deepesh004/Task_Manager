# Task Manager

A complete full-stack Task Manager application built with React (Vite) frontend and Node.js/Express backend with in-memory storage.

## Features

- ✅ Create, **edit title**, toggle completion, delete tasks
- ✅ **Filter: All/Active/Completed**
- ✅ **Task stats** (completed/total)
- ✅ **Frontend persist** (localStorage)
- ✅ Loading states & error handling
- ✅ Clean, responsive UI
- ✅ REST API with validation

## Tech Stack

**Backend:** Node.js, Express, CORS, UUID
**Frontend:** React 18, Vite, Axios
**Storage:** In-memory (resets on restart)

## Quick Start

### 1. Backend (Port 5000)
```bash
cd backend
npm install
npm start
```
Test API: [http://localhost:5000/tasks](http://localhost:5000/tasks)

### 2. Frontend (Port 3000)
```bash
cd frontend
npm install
npm run dev
```
Open: [http://localhost:3000](http://localhost:3000)

## API Endpoints

| Method | Endpoint      | Description              |
|--------|---------------|--------------------------|
| GET    | `/tasks`      | Get all tasks            |
| POST   | `/tasks`      | Create new task `{title}`|
| PATCH  | `/tasks/:id`  | Toggle completion        |
| DELETE | `/tasks/:id`  | Delete task              |

## Folder Structure

```
task-manager/
├── backend/
│   ├── server.js
│   ├── routes/tasks.js
│   └── data/tasksData.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── App.jsx
    │   └── api/
    └── vite.config.js
```

## Development

**Backend:** `npm run dev` (uses nodemon)
**Frontend:** Auto-reloads on file changes

## Screenshots

*(App shows clean UI with add form, toggle buttons, delete, completion states)*

## Assumptions Made

- Backend on port 5000, frontend 3000
- In-memory storage (data lost on restart)
- Simple incremental IDs (UUID ready)
- Inline styles for minimal deps
- Vite for fast React setup (vs CRA)

## Run Both

**Terminal 1:** `cd backend && npm start`  
**Terminal 2:** `cd frontend && npm run dev`

Built for production-quality with clean code and best practices!

