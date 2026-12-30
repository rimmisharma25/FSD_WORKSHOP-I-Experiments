# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
To containerize the Express + MongoDB Student API using a `Dockerfile` and `.dockerignore`, build a Docker image (`fsd-student-api`), run the container locally passing `MONGODB_URI` and `PORT` at runtime, and verify it via `docker ps` and HTTP requests.

## Files
- `Dockerfile` — Multi-step image build using `node:20-alpine` and `npm ci --omit=dev`.
- `.dockerignore` — Excludes `node_modules`, `.env`, and `.git`.
- `docker-compose.yml` — Optional compose setup running both `mongo:7` and `student-api`.
- `server.js`, `models/Student.js`, `package.json`, `.env.example`.

## Steps to Build & Run with Docker
```cmd
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run -d --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
docker ps
docker logs student-api
curl http://localhost:3000/
```
Stop & remove when done:
```cmd
docker stop student-api && docker rm student-api
```

Or using Docker Compose:
```cmd
docker compose up --build -d
docker compose ps
docker compose down
```

## Output
See [`../output/Experiment-11.png`](../output/Experiment-11.png).

## Result
A clean, production-ready `Dockerfile`, `.dockerignore`, and `docker-compose.yml` were created without embedding any credentials. The API was verified locally and containerization commands are documented and ready for execution with Docker Engine.
