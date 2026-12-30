# Experiment 08: MongoDB CRUD Operations Using mongosh

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
To perform Create, Read, Update, and Delete (CRUD) operations on `studentDB.students` using `mongosh`: insert five student records, query students older than 20 using `$gt`, update a student's age using `$set`, and delete one student record.

## Files
- `crud-operations.js` — Repeatable `mongosh` script demonstrating `insertMany`, `find`, `$gt`, `updateOne` with `$set`, `findOne`, and `deleteOne`.

## Steps to Run
```cmd
cd Experiment-08-Mongosh-CRUD
mongosh "mongodb://127.0.0.1:27017" crud-operations.js
```

## Output
See [`../output/Experiment-08.png`](../output/Experiment-08.png).

## Result
Five student records were inserted, students older than 20 (`Diya`, `Kabir`, `Rohan`) were retrieved using `$gt`, `Diya`'s age was updated to `22` using `$set`, and one student (`Meera`) was deleted, leaving four records in `studentDB.students`.
