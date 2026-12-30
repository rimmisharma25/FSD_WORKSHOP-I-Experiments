# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
To implement in-memory CRUD routing for `GET`, `POST`, `PUT`, and `DELETE` HTTP requests using the built-in Node.js `http` module, including JSON body parsing, validation, and proper HTTP status codes (`200`, `201`, `400`, `404`).

## Files
- `server.js` — HTTP server handling `/students` and `/students/:id`.
- `package.json` — Project metadata and start script.

## Steps to Run
```cmd
cd Experiment-05-CRUD-Routes
node server.js
```
Test endpoints using Postman or `curl`:
- `GET http://localhost:3000/students`
- `POST http://localhost:3000/students` with `{"name":"Diya","age":21}`
- `PUT http://localhost:3000/students/{id}` with `{"name":"Diya Sharma","age":22}`
- `DELETE http://localhost:3000/students/{id}`

## Output
See [`../output/Experiment-05.png`](../output/Experiment-05.png).

## Result
All four HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) were tested successfully with JSON request/response payloads and appropriate HTTP status codes. Note that in-memory data resets when the server stops.
