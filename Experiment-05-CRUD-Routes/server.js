// Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js
const http = require("http");

const PORT = process.env.PORT || 3000;

let students = [
  { id: 1, name: "Aarav", age: 20 }
];

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk.toString();
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  // GET /students
  if (method === "GET" && url === "/students") {
    return sendJSON(res, 200, students);
  }

  // POST /students
  if (method === "POST" && url === "/students") {
    try {
      const body = await readBody(req);
      if (!body.name || typeof body.age !== "number") {
        return sendJSON(res, 400, { error: "Valid name and numeric age are required" });
      }
      const newStudent = {
        id: Date.now(),
        name: body.name,
        age: body.age
      };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // PUT /students/:id
  if (method === "PUT" && url.startsWith("/students/")) {
    const id = Number(url.split("/")[2]);
    if (Number.isNaN(id)) {
      return sendJSON(res, 400, { error: "Invalid student ID" });
    }
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "Student not found" });
    }
    try {
      const body = await readBody(req);
      if (!body.name && typeof body.age !== "number") {
        return sendJSON(res, 400, { error: "Provide name or numeric age to update" });
      }
      students[index] = {
        ...students[index],
        ...(body.name ? { name: body.name } : {}),
        ...(typeof body.age === "number" ? { age: body.age } : {})
      };
      return sendJSON(res, 200, students[index]);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  // DELETE /students/:id
  if (method === "DELETE" && url.startsWith("/students/")) {
    const id = Number(url.split("/")[2]);
    if (Number.isNaN(id)) {
      return sendJSON(res, 400, { error: "Invalid student ID" });
    }
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) {
      return sendJSON(res, 404, { error: "Student not found" });
    }
    students.splice(index, 1);
    return sendJSON(res, 200, { message: "Student deleted" });
  }

  // Unrecognized route
  return sendJSON(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`CRUD routing server running at http://localhost:${PORT}`);
});
