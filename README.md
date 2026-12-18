# MT2-LABEXAM — Company Employee Directory Application

Full Stack Development: Web Designing Workshop-3 (Semester 3) — MT2 Lab Examination (Set F).

## Tech Stack
- **Part A:** Node.js (ES Modules), Express.js (in-memory employee array)
- **Part B:** MongoDB (`mongosh` / MongoDB Compass)

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- employees.mongodb.js
|-- screenshots/
```

## Setup

```bash
npm install
```

## Part A: Express.js REST API

Start the server:

```bash
node expressApp.js
```

Expected console output:

```text
Express Server running at http://localhost:5000
```

### Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Welcome page in HTML | `200` |
| `GET` | `/contact` | Company name, office address, and working hours in HTML | `200` |
| `GET` | `/employees` | List all employees as JSON | `200` |
| `GET` | `/employees?department=IT` | Filter employees by department (`[]` if none match) | `200` |
| `GET` | `/employees/:id` | Get a single employee by ID | `200`, `404` |
| `POST` | `/employees` | Add a new employee | `201`, `400`, `409` |
| `PUT` | `/employees/:id` | Update employee details (ID remains unchanged) | `200`, `400`, `404` |
| `DELETE` | `/employees/:id` | Delete an employee by ID | `200`, `404` |
| `*` | Unknown routes | Unknown route error response | `404` |

### Sample `POST /employees` Body

```json
{
  "id": 4,
  "name": "Arjun Bose",
  "department": "IT",
  "designation": "Developer",
  "salary": 58000,
  "leavesLeft": 14
}
```

### Error & Logging Middleware
- **Logging:** Prints `<METHOD> <URL>` for every incoming request.
- **Invalid JSON:** Returns `400` with JSON error message when the request body contains malformed JSON.
- **Server Errors:** Returns `500` for unexpected server errors.
- **Unknown Routes:** Returns `404` with JSON message for undefined routes.

## Part B: MongoDB Queries

Open `mongosh` or MongoDB Compass and execute the setup and queries in `employees.mongodb.js` in order (`Q5` through `Q9`):

- **Setup:** Selects `companyDB` and inserts 6 initial employee records.
- **Q5 (New joining):** Inserts employee `id: 7` ("Meera Joshi") and displays all `IT` employees.
- **Q6 (Salary search):** Displays only `name` and `salary` for employees earning `45000` to `55000` inclusive.
- **Q7 (Leave planning):** Lists `HR` and `Finance` employees with `leavesLeft >= 1`, sorted by `salary` descending.
- **Q8 (Yearly increment):** Increments `salary` by `4000` for all `IT` employees and adds `"team-lead"` to `skills` of employee `id: 2` without duplicates (`$addToSet`).
- **Q9 (End-of-month update):** Runs a single `bulkWrite()` to insert `id: 8`, decrement `id: 1` `leavesLeft` by `2`, upsert `id: 25` with `salary: 40000`, and delete all employees with `leavesLeft: 0`.

## Screenshots Checklist (`screenshots/`)

Before submitting, capture and save screenshots in `screenshots/` for:
1. Running server terminal output (`node expressApp.js`)
2. HTML pages (`GET /` and `GET /contact`) in a browser
3. Postman `GET`, `POST`, `PUT`, and `DELETE` requests
4. One error response (e.g., `400`, `404`, or `409`)
5. Output of each MongoDB query (`Q5`–`Q9`)
