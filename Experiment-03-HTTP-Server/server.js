// Experiment 3: Creating a Basic HTTP Server Using Node.js
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Workshop", "FSD-Workshop-I");
  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
