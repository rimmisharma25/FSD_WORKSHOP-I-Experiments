# Experiment 02: File Handling Using the Node.js fs Module

**Course Outcome:** CO2 | **Knowledge Level:** K3

## Aim
To perform asynchronous Create, Read, Update, and Delete (CRUD) operations on files and directories using the promise-based Node.js `fs/promises` module with `try/catch` error handling.

## Files
- `file-crud.js` — Demonstrates `mkdir`, `writeFile`, `readFile`, `appendFile`, `readdir`, `unlink`, and `rmdir`.
- `package.json` — Project metadata and start script.

## Steps to Run
```cmd
cd Experiment-02-File-Handling
node file-crud.js
```

## Output
See [`../output/Experiment-02.png`](../output/Experiment-02.png).

## Result
The directory `demo-dir` and file `notes.txt` were created, read, updated with appended text, re-read, listed via `readdir()`, and deleted cleanly using asynchronous `fs/promises` methods.
