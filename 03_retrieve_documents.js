// Program 3: Retrieve and filter student documents
const students = db.getSiblingDB("collegeDB").students;
print("All students:");
students.find().forEach(printjson);
print("One student (Krish):");
printjson(students.findOne({ name: "Krish" }));
print("Students with marks greater than 80:");
students.find({ marks: { $gt: 80 } }).forEach(printjson);
print("Students in ELCE branch:");
students.find({ branch: "ELCE" }).forEach(printjson);
