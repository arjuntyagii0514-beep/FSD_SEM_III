# MongoDB Database Operations

A practical project for **Unit 4: MongoDB and Database Operations**, using MongoDB Shell (`mongosh`) and a Student Database Management example.

## Requirements
- MongoDB Community Server (running locally)
- MongoDB Shell (`mongosh`)
- Visual Studio Code (recommended)
- MongoDB Compass (optional, for viewing documents)

Downloads:
- Server: https://www.mongodb.com/try/download/community
- Shell: https://www.mongodb.com/try/download/shell
- Compass: https://www.mongodb.com/products/tools/compass

## Run the programs
Open a terminal in this folder. Check that `mongosh` is installed and the MongoDB server is running:

```bash
mongosh --version
```

Run the scripts in order:

```bash
mongosh "mongodb://localhost:27017" --file ./01_database_creation.js
mongosh "mongodb://localhost:27017" --file ./02_insert_documents.js
mongosh "mongodb://localhost:27017" --file ./03_retrieve_documents.js
mongosh "mongodb://localhost:27017" --file ./04_update_documents.js
mongosh "mongodb://localhost:27017" --file ./05_delete_documents.js
mongosh "mongodb://localhost:27017" --file ./06_update_operators.js
mongosh "mongodb://localhost:27017" --file ./07_advanced_operations.js
mongosh "mongodb://localhost:27017" --file ./08_sort_skip_limit.js
```

On Windows PowerShell, `.ilename.js` can also be used in place of `./filename.js`.

**Important:** Run Program 2 first. It clears and repopulates the `students` collection with sample data, so it can be rerun to restore the starting dataset. Programs 3–8 demonstrate operations on that data. Program 5 deletes a sample record.

## Programs covered

| File | Topic |
|---|---|
| `01_database_creation.js` | Select database and create collection |
| `02_insert_documents.js` | `insertMany()` |
| `03_retrieve_documents.js` | `find()`, `findOne()`, `$gt` |
| `04_update_documents.js` | `updateOne()`, `updateMany()`, `$set` |
| `05_delete_documents.js` | `deleteOne()`, `deleteMany()` |
| `06_update_operators.js` | `$set`, `$inc`, `$push`, `$pull`, `$unset` |
| `07_advanced_operations.js` | `findOneAndUpdate()`, upsert, `bulkWrite()` |
| `08_sort_skip_limit.js` | `sort()`, `skip()`, `limit()` |

## Verify with MongoDB Compass
Connect to:

```text
mongodb://localhost:27017
```

Open database `collegeDB` and collection `students`.

## Learning outcomes
- Create a database and collection.
- Insert, retrieve, update, and delete documents.
- Use MongoDB update operators.
- Perform atomic updates, upserts, and batch writes.
- Sort, skip, and limit query results.

## Author
Add your name, roll number, branch, and institution here before publishing.

The sample student records are fictional and used only for demonstration. The `screenshots/` folder is provided for adding your own genuine execution screenshots.
