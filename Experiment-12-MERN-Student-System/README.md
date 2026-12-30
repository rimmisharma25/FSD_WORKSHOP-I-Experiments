# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
To build a full-stack Student Management System using MongoDB, Express.js, React (Vite), and Node.js (MERN), containerize both backend and frontend using Docker, and prepare deployment configuration for Render.

## Structure
```text
Experiment-12-MERN-Student-System/
|-- backend/
|   |-- models/Student.js
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|   |-- Dockerfile
|   `-- .dockerignore
|-- frontend/
|   |-- src/
|   |   |-- services/studentService.js
|   |   |-- App.jsx
|   |   |-- App.css
|   |   `-- main.jsx
|   |-- index.html
|   |-- vite.config.js
|   |-- package.json
|   |-- .env.example
|   |-- Dockerfile
|   `-- .dockerignore
|-- docker-compose.yml
|-- render.yaml
`-- README.md
```

## API Endpoints
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | List all students | `200 OK` |
| `POST` | `/api/students` | Add a student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Steps to Run Locally
### Backend
```cmd
cd Experiment-12-MERN-Student-System\backend
npm install
copy .env.example .env
node server.js
```
### Frontend
```cmd
cd Experiment-12-MERN-Student-System\frontend
npm install
copy .env.example .env
npm run dev
```

## Docker
```cmd
cd Experiment-12-MERN-Student-System
docker compose up --build -d
```

## Render Deployment
1. Push repository to GitHub.
2. On Render, select **New → Blueprint** and point to this repo (`Experiment-12-MERN-Student-System/render.yaml`).
3. Set `MONGODB_URI`, `CLIENT_ORIGIN` on the backend service and `VITE_API_BASE_URL` on the frontend service.
4. Deploy and verify adding/deleting students persists in MongoDB Atlas.

## Output
See [`../output/Experiment-12.png`](../output/Experiment-12.png).

## Result
The complete MERN Student Management System backend and React/Vite frontend were built with REST APIs, CORS, Dockerfiles, Compose config, and Render deployment blueprint.
