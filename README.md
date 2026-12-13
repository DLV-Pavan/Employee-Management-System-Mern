# Employee Management System

A full-stack employee directory built with React, Express, and MongoDB. The application lets users add, view, search, update, and delete employee records.

## 1. Project Overview

The project is split into a Vite-powered React frontend and a Node.js/Express backend. The backend exposes a REST API and uses Mongoose to store employee records in MongoDB.

## 2. Features

- Add employee records with name, email, phone, department, designation, and salary.
- View employee records in a table and search by name, email, or department.
- Edit and delete existing records.
- Validate required fields in the frontend forms and enforce employee data rules using Mongoose validation in the backend.
- Show loading and error messages when the employee list is fetched.

## 3. Technologies Used

- **Frontend:** React, Vite, Axios, Bootstrap
- **Backend:** Node.js, Express, Mongoose, dotenv, CORS
- **Database:** MongoDB

## 4. Project Folder Structure

```text
employee-management-mern/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── employeeController.js
│   ├── models/
│   │   └── Employee.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   └── EmployeeList.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── README.md
```

## 5. Application Architecture

The React components use the Axios client in `frontend/src/services/api.js` to send requests to the Express API. The API routes in `backend/routes/employeeRoutes.js` call controller functions in `backend/controllers/employeeController.js`. Those controllers read or modify employee records through the Mongoose model in `backend/models/Employee.js`. The database connection is configured in `backend/config/db.js`.

The frontend API base URL is read from `VITE_API_URL`. If it is not set, the client uses `http://localhost:5000/api`.

## 6. MongoDB Configuration

The backend reads `MONGO_URI` and `PORT` from `backend/.env`. Start with the provided template:

```powershell
cd backend
Copy-Item .env.example .env
```

Edit `backend/.env` and replace the placeholder values in `MONGO_URI` with your MongoDB connection details. Keep real credentials private; do not commit `.env`. `PORT` defaults to `5000` in the example.

## 7. Installation and Setup

Install dependencies separately in each application folder. In PowerShell, from the project root:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Configure `backend/.env` as described above. In a second terminal, from the project root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
```

The frontend template sets `VITE_API_URL=http://localhost:5000/api`. Change this value if the backend API uses a different URL. Restart the Vite development server after changing frontend environment variables.

## 8. How to Run the Application

Start the backend from the `backend` folder:

```powershell
npm run dev
```

Start the frontend from the `frontend` folder in a separate terminal:

```powershell
npm run dev
```

Open the local address printed by Vite in the frontend terminal. The backend connects to MongoDB before it starts listening; ensure the MongoDB URI is valid and accessible.

## 9. REST API Endpoints

The employee API base path is `/api/employees`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/employees` | Return all employees |
| `POST` | `/api/employees` | Create an employee |
| `PUT` | `/api/employees/:id` | Update an employee by MongoDB ID |
| `DELETE` | `/api/employees/:id` | Delete an employee by MongoDB ID |

Create and update requests use a JSON employee object with `name`, `email`, `phone`, `department`, `designation`, and `salary` fields. The server also provides `GET /test` as a simple route check. Unknown routes return `404` with `{ "message": "API route not found" }`.

## 10. Validation and Error Handling

The employee model requires all six employee fields. It trims names, department, designation, and email; converts email to lowercase; checks email format; requires a 10-digit phone number; and requires salary to be greater than zero. The add form also checks phone length and positive salary before sending the request.

For create and update operations, Mongoose validation errors return `400` with a readable message and field error list. Duplicate email errors return `409`. Update and delete requests validate the MongoDB ID and return `400` if it is invalid, or `404` if no employee with that ID exists. Unexpected controller errors return a safe `500` message.

## 11. AI Development Experience – Code0

I used the Code0 VS Code extension as an AI development assistant during this project. It helped me review the application, identify improvements, and implement selected changes. I reviewed the generated code and independently verified the relevant functionality.

### Code0 Activities

1. **Project Review:** Used Code0 to review the MERN project and identify areas for improvement.
2. **Frontend API Configuration:** Used Code0 to configure the API base URL through environment variables.
3. **Backend Validation:** Used Code0 to improve validation, invalid ID handling, and duplicate email error responses.
4. **404 Error Handling:** Used Code0 to add handling for unknown API routes.
5. **Project Documentation:** Used Code0 to create the project README.

For verification, I tested employee CRUD operations, duplicate email handling, invalid employee IDs, and frontend functionality using the browser and Postman.

## 12. Known Limitations

- The application currently focuses on basic employee management operations.
- User authentication and role-based access control are not implemented.
- Automated unit and integration tests have not been added.
- The application requires a valid MongoDB connection to run.
