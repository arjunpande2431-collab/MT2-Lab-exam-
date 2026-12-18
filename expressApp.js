import express from "express";

const app = express();
const PORT = 5000;

// In-memory employee directory (starts with 3 employees)
const employees = [
  {
    id: 1,
    name: "Anil Kumar",
    department: "HR",
    designation: "Manager",
    salary: 55000,
    leavesLeft: 12,
  },
  {
    id: 2,
    name: "Pooja Sharma",
    department: "IT",
    designation: "Developer",
    salary: 60000,
    leavesLeft: 8,
  },
  {
    id: 3,
    name: "Sneha Nair",
    department: "Finance",
    designation: "Accountant",
    salary: 48000,
    leavesLeft: 5,
  },
];

// Logging middleware: prints request method and URL for every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// Parse incoming JSON payloads
app.use(express.json());

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isNonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function findEmployeeById(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id)) {
    return null;
  }
  return employees.find((emp) => emp.id === id) ?? null;
}

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Company Employee Directory</title>
      </head>
      <body>
        <h1>Welcome to NovaTech Solutions</h1>
        <p>Manage and explore our company employee directory using the REST API.</p>
        <p>Visit <a href="/contact">/contact</a> for office details or <a href="/employees">/employees</a> for employee records.</p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Contact - NovaTech Solutions</title>
      </head>
      <body>
        <h1>NovaTech Solutions</h1>
        <p><strong>Office Address:</strong> 42 Tech Park Road, Sector 18, Bengaluru 560001</p>
        <p><strong>Working Hours:</strong> Monday to Friday, 9:00 AM - 6:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/employees", (req, res) => {
  const { department } = req.query;

  if (typeof department === "string" && department.trim().length > 0) {
    const targetDepartment = department.trim().toLowerCase();
    const filteredEmployees = employees.filter(
      (emp) => emp.department.toLowerCase() === targetDepartment
    );
    return res.status(200).json(filteredEmployees);
  }

  return res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const employee = findEmployeeById(req.params.id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.status(200).json(employee);
});

// Q3. Add, update and delete employees
app.post("/employees", (req, res) => {
  const { id, name, department, designation, salary, leavesLeft } = req.body ?? {};

  if (
    typeof id !== "number" ||
    !Number.isInteger(id) ||
    !isNonEmptyString(name) ||
    !isNonEmptyString(department) ||
    !isNonEmptyString(designation) ||
    !isPositiveNumber(salary) ||
    !isNonNegativeNumber(leavesLeft)
  ) {
    return res.status(400).json({
      message:
        "Invalid employee data. Ensure id, name, department, designation, positive salary, and non-negative leavesLeft are provided.",
    });
  }

  const exists = employees.some((emp) => emp.id === id);
  if (exists) {
    return res.status(409).json({
      message: `Employee with id ${id} already exists`,
    });
  }

  const newEmployee = {
    id,
    name: name.trim(),
    department: department.trim(),
    designation: designation.trim(),
    salary,
    leavesLeft,
  };

  employees.push(newEmployee);

  return res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee,
  });
});

app.put("/employees/:id", (req, res) => {
  const employee = findEmployeeById(req.params.id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const { name, department, designation, salary, leavesLeft } = req.body ?? {};

  if (name !== undefined && !isNonEmptyString(name)) {
    return res.status(400).json({ message: "Name must be a non-empty string" });
  }
  if (department !== undefined && !isNonEmptyString(department)) {
    return res.status(400).json({ message: "Department must be a non-empty string" });
  }
  if (designation !== undefined && !isNonEmptyString(designation)) {
    return res.status(400).json({ message: "Designation must be a non-empty string" });
  }
  if (salary !== undefined && !isPositiveNumber(salary)) {
    return res.status(400).json({ message: "Salary must be a positive number" });
  }
  if (leavesLeft !== undefined && !isNonNegativeNumber(leavesLeft)) {
    return res.status(400).json({ message: "leavesLeft must be a non-negative number" });
  }

  if (name !== undefined) employee.name = name.trim();
  if (department !== undefined) employee.department = department.trim();
  if (designation !== undefined) employee.designation = designation.trim();
  if (salary !== undefined) employee.salary = salary;
  if (leavesLeft !== undefined) employee.leavesLeft = leavesLeft;

  return res.status(200).json({
    message: "Employee updated successfully",
    employee,
  });
});

app.delete("/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = Number.isInteger(id)
    ? employees.findIndex((emp) => emp.id === id)
    : -1;

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const [deletedEmployee] = employees.splice(index, 1);

  return res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee,
  });
});

// Q4. Unknown route handler (404)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Q4. Error-handling middleware (400 for invalid JSON, 500 for other errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON in request body",
    });
  }

  console.error("Server error:", err);
  return res.status(500).json({
    message: "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
