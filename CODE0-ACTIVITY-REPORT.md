# Code0 Activity Report

## Project: Employee Management System (MERN)

### Activity 1: Project Review
- **AI assistance:** Asked Code0 to review the complete MERN project.
- **Outcome:** Identified improvements related to validation, error handling, API configuration, and project documentation.
- **Independent verification:** Reviewed the recommendations and checked the existing project files.

### Activity 2: Frontend API Configuration
- **AI assistance:** Asked Code0 to configure the frontend API URL using an environment variable.
- **Files:** `frontend/src/services/api.js`, `frontend/.env.example`
- **Outcome:** API URL can be configured through `VITE_API_URL`.
- **Independent verification:** Tested adding employees and searching employee records.

### Activity 3: Backend Validation and Error Handling
- **AI assistance:** Asked Code0 to improve backend validation and error handling.
- **File:** `backend/controllers/employeeController.js`
- **Outcome:** Added invalid ID handling, duplicate email handling, and readable validation errors.
- **Independent verification:** Tested invalid employee IDs and duplicate email requests using Postman. Verified HTTP 400 and 409 responses.

### Activity 4: Unknown API Route Handling
- **AI assistance:** Asked Code0 to add handling for unknown API routes.
- **File:** `backend/server.js`
- **Outcome:** Added a 404 response for unknown API routes.
- **Independent verification:** Reviewed the server code and checked JavaScript syntax using `node --check`. 

### Activity 5: Project Documentation
- **AI assistance:** Asked Code0 to create project documentation.
- **File:** `README.md`
- **Outcome:** Added project overview, technologies, architecture, setup instructions, API endpoints, and validation details.
- **Independent verification:** Reviewed the README, committed it to Git, and pushed it to the public GitHub repository.

## Conclusion
Code0 was used as a development assistant to review the project, suggest improvements, and help implement selected changes. I reviewed the generated changes and independently tested the relevant application functionality using the browser and Postman.
