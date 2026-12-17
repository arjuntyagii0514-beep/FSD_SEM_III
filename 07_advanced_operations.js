// Program 7: Atomic update, upsert, and bulkWrite
const students = db.getSiblingDB("collegeDB").students;
const updated = students.findOneAndUpdate(
    { rollNo: 41 },
    { $set: { verification: "Verified" } },
    { returnDocument: "after" }
);
print("Updated document:");
printjson(updated);

const upsert = students.updateOne(
    { rollNo: 50 },
    { $set: { name: "Vishal", branch: "ELCE", age: 20, marks: 88, skills: ["MongoDB"] } },
    { upsert: true }
);
print("Upsert result:");
printjson(upsert);

const bulk = students.bulkWrite([
    { insertOne: { document: { name: "Rohit", rollNo: 51, branch: "CSE", age: 21, marks: 75, skills: ["JavaScript"] } } },
    { updateOne: { filter: { rollNo: 41 }, update: { $inc: { marks: 2 } } } }
]);
print("bulkWrite result:");
printjson(bulk);
students.find().forEach(printjson);
