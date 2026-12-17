// Program 2: Insert sample student documents
// Reset the collection first so rerunning this script does not create duplicates.
const students = db.getSiblingDB("collegeDB").students;
students.deleteMany({});
const result = students.insertMany([
    { name: "Krish", rollNo: 41, branch: "ELCE", age: 20, marks: 85, status: "Active", skills: ["C++", "Python"] },
    { name: "Rahul", rollNo: 42, branch: "CSE", age: 21, marks: 78, status: "Active", skills: ["Java", "HTML"] },
    { name: "Aman", rollNo: 43, branch: "ECE", age: 20, marks: 90, status: "Inactive", skills: ["Python", "MongoDB"] }
]);
print("Inserted " + result.insertedIds.length + " student documents.");
students.find().forEach(printjson);
