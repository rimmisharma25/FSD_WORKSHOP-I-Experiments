// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run using: mongosh "mongodb://127.0.0.1:27017" crud-operations.js

db = db.getSiblingDB("studentDB");
print("switched to db studentDB");

// Clean previous test records so the script is repeatable
db.students.deleteMany({});

print("\n--- 1. Insert Five Student Records (insertMany) ---");
const insertRes = db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
printjson(insertRes);

print("\n--- 2. Find Students Older Than 20 ($gt) ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

print("\n--- 3. Update Student Age Using $set ---");
const updateRes = db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
printjson(updateRes);

print("\n--- 4. Verify Updated Document (findOne) ---");
printjson(db.students.findOne({ rollNo: "CSE102" }));

print("\n--- 5. Delete One Student (deleteOne) ---");
const deleteRes = db.students.deleteOne({ rollNo: "CSE104" });
printjson(deleteRes);

print("\n--- 6. Verify Remaining Records (4 expected) ---");
printjson(db.students.find().toArray());
