# Experiment 10: Version Control and GitHub Submission

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
To push the MongoDB and Express project (and all 12 FSD Workshop-I experiments) to GitHub with a clean folder structure, comprehensive `README.md`, and proper `.gitignore` excluding secrets and dependencies.

## Repository URL
- https://github.com/rimmisharma25/FSD_WORKSHOP-I-Experiments.git

## Files Included in Root
- `.gitignore` — Excludes `node_modules/`, `.env`, `.env.local`, `dist/`, `build/`, and log files.
- `README.md` — Contains student name, roll number, branch/section, repository tree, and index of all 12 experiments.
- Sequential experiment folders (`Experiment-01-Event-Loop` through `Experiment-12-MERN-Student-System`).
- `output/` — Genuine terminal output screenshots for each experiment.

## Git Commands Used
```cmd
git init
git status
git add .
git commit -m "Experiment 09: REST API using Express and MongoDB"
git log --oneline
git remote -v
git push -u origin main
```

## Security Verification Checklist
- [x] `node_modules/` is ignored via `.gitignore` and not committed.
- [x] `.env` files are ignored via `.gitignore` and not committed.
- [x] Only `.env.example` (variable names / sample local URIs) is tracked.
- [x] Each experiment has its own dedicated commit in sequential order.

## Output
See [`../output/Experiment-10.png`](../output/Experiment-10.png).

## Result
The Git repository was initialized and maintained with clean sequential commits, proper `.gitignore` rules, and verified tracked files excluding secrets and `node_modules/`.
