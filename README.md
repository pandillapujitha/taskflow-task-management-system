# TaskFlow – Task Management System


## 🌐 Live Demo

Check out the deployed Task Management Website:

**[Task Management Website – Live Demo](https://task-management-website-ap.netlify.app/)**


College Milestone Project 3. A Kanban-style task manager with a React frontend and an Express + MongoDB REST API.

## Features
- Add, view, edit and delete tasks; move them between To Do, In Progress and Completed
- Search by title, filter by status and priority, sort by creation date or due date
- Dashboard counts: total, pending (the To Do tasks), in progress, completed
- Server-side validation, error handling and a responsive layout

## Tech stack
React, Vite, CSS | Node.js, Express 5 (Router) | MongoDB Atlas, Mongoose

## Folder structure
```
backend/    server.js, config, models, controllers, routes, middleware
frontend/   index.html, src (App, api, components, styles)
postman/    TaskFlow.postman_collection.json
```

## Run in VS Code on Windows
### 1. Install
Node.js LTS (nodejs.org), VS Code, Git and Postman. Unzip the project and use File > Open Folder.

### 2. Create the database (MongoDB Atlas)
1. Sign up at mongodb.com/atlas and create a free cluster.
2. Database Access: add a database user with a password.
3. Network Access: add your IP address.
4. Connect > Drivers: copy the connection string.

### 3. Start the backend
Open Terminal > New Terminal and choose **Command Prompt**.
```
cd backend
npm install
copy .env.example .env
```
Edit `backend/.env`: paste your connection string, put in the real password and keep `/taskflow` before the `?`.
```
npm run dev
```
You should see `MongoDB connected` and `Server running on http://localhost:5000`.

### 4. Start the frontend
Open a second terminal (the + button) and keep the first one running.
```
cd frontend
npm install
copy .env.example .env
npm run dev
```
Open http://localhost:5173.

## Environment variables
| File | Name | Meaning |
|---|---|---|
| backend/.env | PORT | API port (5000) |
| backend/.env | MONGODB_URI | Atlas connection string |
| backend/.env | CLIENT_URL | Allowed frontend URL(s), comma separated |
| frontend/.env | VITE_API_URL | Backend URL ending in /api |

## API documentation
Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | / | Health check | 200 |
| GET | /api/tasks | List tasks | 200 |
| GET | /api/tasks/stats | Task counts | 200 |
| GET | /api/tasks/:id | View one task | 200 |
| POST | /api/tasks | Create a task | 201 |
| PUT | /api/tasks/:id | Update any fields | 200 |
| DELETE | /api/tasks/:id | Delete a task | 200 |

Query options for `GET /api/tasks`: `search`, `status`, `priority`, `sort` (`newest`, `oldest`, `dueAsc`, `dueDesc`).

| Field | Rules |
|---|---|
| title | Required when creating, up to 100 characters |
| description | Optional, up to 1000 characters |
| status | To Do (default), In Progress, Completed |
| priority | Low, Medium (default), High |
| dueDate | Optional, YYYY-MM-DD |

Example body:
```json
{ "title": "Prepare report", "priority": "High", "dueDate": "2026-12-31" }
```
Success: `{ "success": true, "data": { } }`
Error: `{ "success": false, "message": "Title is required" }`

Error codes: 400 invalid input or id, 404 not found, 500 server error.

## Testing with Postman
Import `postman/TaskFlow.postman_collection.json` and run the requests in order. "Create task" saves the new id automatically.

## Upload to GitHub
Create an empty repository on GitHub, then in the project folder:
```
git init
git add .
git commit -m "TaskFlow milestone project 3"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/taskflow.git
git push -u origin main
```
`.env` files are ignored, so your password is not uploaded.

## Deploy the backend on Render
1. New > Web Service, and connect the repository.
2. Root Directory `backend`, Build Command `npm install`, Start Command `npm start`.
3. Add `MONGODB_URI` and `CLIENT_URL` as environment variables.
4. In Atlas Network Access, allow Render's outbound IP addresses (shown in the Render service). `0.0.0.0/0` also works but opens access to any address, so use a strong password.

## Deploy the frontend on Netlify
1. Add new project > import the repository (`netlify.toml` sets the build).
2. Add `VITE_API_URL` = `https://YOUR-SERVICE.onrender.com/api`, then deploy.
3. Set `CLIENT_URL` on Render to your Netlify URL (no trailing slash) and redeploy.

A free Render service sleeps when idle, so the first request can take about a minute.

Note: there is no login, so anyone with the live link can edit the tasks.

## Troubleshooting
| Problem | Fix |
|---|---|
| `bad auth` | Check the database username and password in MONGODB_URI |
| Connection timeout | Add your current IP in Atlas Network Access |
| "Cannot reach the server" | Start the backend; check VITE_API_URL and CLIENT_URL |
| "running scripts is disabled" | Use Command Prompt instead of PowerShell |
