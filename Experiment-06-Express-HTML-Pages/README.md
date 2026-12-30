# Experiment 06: Express Server Serving Separate HTML Pages

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
To create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the asynchronous Node.js `fs/promises` module, with a `404` handler for unknown routes.

## Files
- `server.js` — Express application routing `/`, `/about`, `/contact`, and `404`.
- `public/index.html`, `public/about.html`, `public/contact.html` — Separate HTML pages.
- `package.json` — ES module config and `express` dependency.

## Steps to Run
```cmd
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
- `http://localhost:3000/services` (returns `404 Page not found`)

## Output
See [`../output/Experiment-06.png`](../output/Experiment-06.png).

## Result
The Express server successfully read and served `index.html`, `about.html`, and `contact.html` asynchronously using `readFile()`, and returned status `404` for unknown routes like `/services`.
