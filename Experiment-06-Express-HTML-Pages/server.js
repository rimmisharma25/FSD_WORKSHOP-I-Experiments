// Experiment 6: Express Server Serving Separate HTML Pages
import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to read and send an HTML file from public/
async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const content = await readFile(filePath, "utf8");
    res.status(200).type("html").send(content);
  } catch (err) {
    console.error(`Error reading ${fileName}:`, err.message);
    res.status(500).type("text/plain").send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

// 404 handler for unrecognized routes
app.use((req, res) => {
  res.status(404).type("html").send("<h1>Page not found</h1><p>Status: 404</p>");
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
