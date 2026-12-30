# Experiment 03: Creating a Basic HTTP Server Using Node.js

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
To create a basic HTTP server using Node.js `http.createServer()` that responds with `"Hello World"` along with proper HTTP status code (`200 OK`) and response headers (`Content-Type` and `X-Workshop`).

## Files
- `server.js` — Basic Node.js HTTP server listening on port `3000`.
- `package.json` — Project metadata and start script.

## Steps to Run
```cmd
cd Experiment-03-HTTP-Server
node server.js
```
Then open `http://localhost:3000` in a browser or test via curl/Postman:
```cmd
curl -i http://localhost:3000
```

## Output
See [`../output/Experiment-03.png`](../output/Experiment-03.png).

## Result
The HTTP server started on `http://localhost:3000` and returned status `200 OK`, header `Content-Type: text/plain; charset=utf-8`, custom header `X-Workshop: FSD-Workshop-I`, and response body `Hello World`.
