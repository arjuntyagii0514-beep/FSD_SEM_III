// Program 1: Create/select database and collection
const database = db.getSiblingDB("collegeDB");
if (!database.getCollectionNames().includes("students")) {
    database.createCollection("students");
    print("Collection 'students' created.");
} else {
    print("Collection 'students' already exists.");
}
print("Database: " + database.getName());
print("Collections: " + database.getCollectionNames().join(", "));
