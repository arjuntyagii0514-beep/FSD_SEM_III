// Program 5: Delete one and multiple student documents
const students = db.getSiblingDB("collegeDB").students;
const one = students.deleteOne({ rollNo: 43 });
print("Documents deleted by deleteOne: " + one.deletedCount);
const many = students.deleteMany({ status: "Inactive" });
print("Documents deleted by deleteMany: " + many.deletedCount);
print("Remaining students:");
students.find().forEach(printjson);
