// Experiment 2: File and Directory CRUD Operations Using the Node.js fs Module
const fs = require("fs/promises");
const path = require("path");

const dirPath = path.join(__dirname, "demo-dir");
const filePath = path.join(dirPath, "notes.txt");

async function runFileAndDirCRUD() {
  try {
    // 1. Create directory
    await fs.mkdir(dirPath, { recursive: true });
    console.log("Directory created: demo-dir");

    // 2. Create file (Write)
    await fs.writeFile(filePath, "FSD Workshop-I", "utf8");
    console.log("File created: demo-dir/notes.txt");

    // 3. Read file (Original content)
    const originalContent = await fs.readFile(filePath, "utf8");
    console.log("Original content:");
    console.log(originalContent);

    // 4. Update file (Append)
    await fs.appendFile(filePath, "\nLearning Node.js file system module.", "utf8");
    console.log("\nFile updated (appended new text).");

    // 5. Read file again (Updated content)
    const updatedContent = await fs.readFile(filePath, "utf8");
    console.log("Updated content:");
    console.log(updatedContent);

    // 6. Read directory contents
    const files = await fs.readdir(dirPath);
    console.log("\nDirectory contents:", files);

    // 7. Delete file
    await fs.unlink(filePath);
    console.log("File deleted.");

    // 8. Delete directory
    await fs.rmdir(dirPath);
    console.log("Directory deleted.");

    console.log("\nVerification: demo-dir and notes.txt are no longer present after completion.");
  } catch (err) {
    console.error("File system error:", err.message);
  }
}

runFileAndDirCRUD();
