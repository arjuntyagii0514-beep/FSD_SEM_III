// Program 6: Demonstrate MongoDB update operators
const students = db.getSiblingDB("collegeDB").students;
students.updateOne({ rollNo: 41 }, { $set: { branch: "ELCE" } });
students.updateOne({ rollNo: 41 }, { $inc: { marks: 5 } });
students.updateOne({ rollNo: 41 }, { $push: { skills: "MongoDB" } });
students.updateOne({ rollNo: 41 }, { $pull: { skills: "C++" } });
students.updateOne({ rollNo: 42 }, { $unset: { status: "" } });
print("Records after update operators:");
students.find().forEach(printjson);
