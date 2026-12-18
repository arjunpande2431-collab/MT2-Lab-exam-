// Part B: MongoDB Queries (MT2 Lab Examination - Set F)
// Run in mongosh or MongoDB Compass / VS Code MongoDB Playground

// Setup: Select database and insert initial employee records
use("companyDB");

db.employees.insertMany([
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
  { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
  { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 },
  { id: 6, name: "Divya Reddy", department: "Finance", designation: "Analyst", salary: 52000, leavesLeft: 0 }
]);

// Q5. New joining
// Insert a new IT employee (id 7, "Meera Joshi", Developer, 58000, 15) and display all IT employees.
db.employees.insertOne({
  id: 7,
  name: "Meera Joshi",
  department: "IT",
  designation: "Developer",
  salary: 58000,
  leavesLeft: 15
});

db.employees.find({ department: "IT" });

// Q6. Salary search
// Display only the name and salary of employees with salary from 45000 to 55000 (both included).
db.employees.find(
  { salary: { $gte: 45000, $lte: 55000 } },
  { _id: 0, name: 1, salary: 1 }
);

// Q7. Leave planning
// List HR and Finance employees with at least one leave left, sorted by salary from high to low.
db.employees
  .find({
    department: { $in: ["HR", "Finance"] },
    leavesLeft: { $gte: 1 }
  })
  .sort({ salary: -1 });

// Q8. Yearly increment
// Increase salary of every IT employee by 4000, then add "team-lead" to employee id 2 without duplicates.
db.employees.updateMany(
  { department: "IT" },
  { $inc: { salary: 4000 } }
);

db.employees.updateOne(
  { id: 2 },
  { $addToSet: { skills: "team-lead" } }
);

// Q9. End-of-month update
// Single bulkWrite() performing: insert id 8, reduce id 1 leavesLeft by 2, upsert id 25 salary 40000, delete leavesLeft == 0.
db.employees.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        name: "Rohan Das",
        department: "Finance",
        designation: "Executive",
        salary: 42000,
        leavesLeft: 6
      }
    }
  },
  {
    updateOne: {
      filter: { id: 1 },
      update: { $inc: { leavesLeft: -2 } }
    }
  },
  {
    updateOne: {
      filter: { id: 25 },
      update: { $set: { salary: 40000 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { leavesLeft: 0 }
    }
  }
]);
