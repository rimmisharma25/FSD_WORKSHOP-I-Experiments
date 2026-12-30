# Experiment 07: MongoDB Database and Collection Setup

**Course Outcome:** CO4 | **Knowledge Level:** K3

## Aim
To install/connect to MongoDB locally using `mongosh`, create a database named `studentDB`, create a collection named `students`, insert a sample student document, and verify persistence using `find()`.

## Files
- `setup-db.js` — `mongosh` script to create `studentDB`, `students`, insert a document, and verify collections/databases.

## Steps to Run
Ensure the MongoDB service is running locally on `127.0.0.1:27017`, then run:
```cmd
cd Experiment-07-MongoDB-Setup
mongosh "mongodb://127.0.0.1:27017" setup-db.js
```

## Output
See [`../output/Experiment-07.png`](../output/Experiment-07.png).

## Result
Successfully connected to MongoDB, switched to `studentDB`, created the `students` collection, inserted a student document, and verified both the collection and database entries.
