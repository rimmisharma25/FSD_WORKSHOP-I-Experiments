# Experiment 09: Developing a REST API Using Express and MongoDB

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
To develop a RESTful API using Express.js, Mongoose, and dotenv that connects to MongoDB and exposes `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id` endpoints with schema validation and proper error handling.

## Project Structure
```text
Experiment-09-REST-API/
|-- models/Student.js
|-- routes/studentRoutes.js
|-- server.js
|-- package.json
|-- .env.example
`-- README.md
```

## API Endpoints
| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | Health / welcome message | `200 OK` |
| `POST` | `/students` | Create a new student | `201 Created` |
| `GET` | `/students` | Get all students | `200 OK` |
| `PUT` | `/students/:id` | Update a student by ID | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by ID | `200 OK` |

## Steps to Run
```cmd
cd Experiment-09-REST-API
npm install
copy .env.example .env
node server.js
```

## Output
See [`../output/Experiment-09.png`](../output/Experiment-09.png).

## Result
The Express server connected to MongoDB using Mongoose and handled all CRUD operations (`POST`, `GET`, `PUT`, `DELETE`) with validation and appropriate HTTP status codes.
