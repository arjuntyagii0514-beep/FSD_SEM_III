// Program 4: Update one and multiple student documents
const students = db.getSiblingDB("collegeDB").students;
const one = students.updateOne({ rollNo: 41 }, { $set: { marks: 95 } });
print("updateOne matched: " + one.matchedCount + ", modified: " + one.modifiedCount);
const many = students.updateMany({ age: 20 }, { $set: { status: "Active" } });
print("updateMany matched: " + many.matchedCount + ", modified: " + many.modifiedCount);
students.find().forEach(printjson);
