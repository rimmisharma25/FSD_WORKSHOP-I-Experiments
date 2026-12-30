// Experiment 7: MongoDB Database and Collection Setup (mongosh script)
// Run using: mongosh "mongodb://127.0.0.1:27017" setup-db.js

db = db.getSiblingDB("studentDB");
print("switched to db studentDB");

print("\n--- Create Collection ---");
printjson(db.createCollection("students"));

print("\n--- Insert Sample Document ---");
printjson(
  db.students.insertOne({
    rollNo: "CSE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "CSE"
  })
);

print("\n--- Verify Collections ---");
printjson(db.getCollectionNames());

print("\n--- Verify Document using find() ---");
printjson(db.students.find().toArray());

print("\n--- Show Databases ---");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));
