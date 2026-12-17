// Program 8: Sorting, skipping, and limiting query results
const students = db.getSiblingDB("collegeDB").students;
print("Ascending by marks:");
students.find().sort({ marks: 1 }).forEach(printjson);
print("Descending by marks:");
students.find().sort({ marks: -1 }).forEach(printjson);
print("After skipping two documents:");
students.find().skip(2).forEach(printjson);
print("First three documents:");
students.find().limit(3).forEach(printjson);
print("Combined sort, skip, and limit:");
students.find().sort({ marks: -1 }).skip(1).limit(3).forEach(printjson);
