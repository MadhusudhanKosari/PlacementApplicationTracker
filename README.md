PlaceTrack -- Job Application Tracker
PlaceTrack is a MERN stack web application that helps students and job
seekers organize their job applications in one place. It provides a
central dashboard to monitor application progress and manage important
details such as company names, job roles, application statuses,
interview dates, job-posting links, locations, and notes.
Features
- Dashboard with application statistics, including total applications,
  applied applications, interviews, and offers.
- Create, view, update, and delete job applications.
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected
- Search applications by company name or job role.
- Filter applications by status.
- Store application dates, optional interview dates, job-posting URLs,
  locations, and notes.
- Frontend form handling and backend request validation.
- Error handling for invalid input and unsuccessful API requests.
- Responsive user interface.
- MongoDB persistence.
Technology Stack
  Layer                     Technologies
  Frontend                  React, Vite, JavaScript, CSS
Backend                   Node.js, Express.js, REST API
Validation                express-validator, Mongoose schema validation
Database                  MongoDB Atlas, Mongoose
Development and testing   Git, GitHub, Postman, VS Code, Code0
Project Structure
PlacementApplicationTracker/
├── client/
│   ├── src/
│   │   ├── services/
│   │   │   └── applicationService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── validators/
│   │   └── applicationValidator.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── screenshots/
│   ├── Dashboard.jpeg
│   ├── d1.jpeg
│   ├── p0.jpeg
│   ├── p1.jpeg
│   └── p2.jpeg
├── .gitignore
└── README.md
Getting Started
Prerequisites
- Node.js and npm
- A MongoDB Atlas account or another MongoDB instance
- Git
1. Clone the repository
git clone https://github.com/MadhusudhanKosari/PlacementApplicationTracker.git
cd PlacementApplicationTracker
2. Configure and run the backend
Open a terminal in the project root and run:
cd server
npm install
Create a file named .env inside the server directory. Add your own
MongoDB connection string locally:
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
Replace your_mongodb_connection_string with your own MongoDB
connection string. Do not commit this .env file or share its
credentials.

Start the backend:
npm run dev
The backend runs at:
http://localhost:5000
3. Configure and run the frontend
Keep the backend terminal running. Open a second terminal in the project
root and run:
cd client
npm install
Create a file named .env inside the client directory:
VITE_API_URL=http://localhost:5000/api/applications
Start the frontend:
npm run dev
Open the local frontend URL shown by Vite. By default, it is:
http://localhost:5173
Environment variable templates
The repository includes server/.env.example and client/.env.example
as templates. Copy their contents into local .env files and configure
your own values. The actual .env files are excluded from Git.
API Endpoints
Base path: /api/applications

  Method     Endpoint                    Description
  POST     /api/applications         Create an application
GET      /api/applications         Retrieve applications
GET      /api/applications/stats   Retrieve dashboard statistics
PUT      /api/applications/:id     Update an application
DELETE   /api/applications/:id     Delete an application
Search and filtering examples
Search by company name or role:
GET /api/applications?search=company
Filter by status:
GET /api/applications?status=Interview
Combine search and status filters:
GET /api/applications?search=developer&status=Applied
Validation and Error Handling
The backend validates incoming application data before it reaches the
controller. The application includes:
- Required company and role fields.
- Supported application status values.
- Date and URL validation.
- Field length restrictions.
- Validation of MongoDB document IDs for update and delete operations.
- An allowlist of fields accepted by the update controller.
- Handling for invalid request data and missing records.
- A request body size limit.
- Centralized handling of unexpected server errors.
The frontend displays loading, validation, error, empty, and success
states while communicating with the API.
Screenshots
Application Dashboard

Search and Filter

Code0 -- AI-Assisted Development Evidence
Code0 in VS Code was used as a development assistant for selected
code-review and analysis activities. It was used to review existing
code, identify potential issues, prepare a manual testing checklist, and
assess the project structure.

The following screenshots are the saved evidence from the Code0
sessions:
Code0 Activity Evidence 1

Code0 Activity Evidence 2

Code0 Activity Evidence 3

Activities performed with Code0
1. Backend server review: Reviewed the Express server setup and
   discussed its middleware, route mounting, and error-handling
   structure. No files were modified during this review.
2. React and frontend review: Reviewed the main React component,
   API service, state management, effects, form handling, and search
   behavior. Potential issues were assessed, and relevant changes were
   implemented and verified independently.
3. Backend validation review: Reviewed the request validators,
   Mongoose model, and routes. Suggestions were evaluated, and selected
   validation and schema improvements were implemented by the
   developer.
4. Manual API testing checklist: Used Code0 to prepare a checklist
   of API test cases. The checklist was intended for manual
   verification; Code0 was not represented as having executed those
   tests.
5. Architecture and code quality review: Reviewed the overall
   separation of frontend, API service, routes, controllers,
   validators, and database model, and considered possible future
   improvements.
Code0 provided suggestions and analysis; the developer reviewed the
recommendations, made the code changes, and performed independent
verification. Code0 did not directly modify project files during the
documented review activities.
AI-Assisted Development
AI assistance was used selectively to support code understanding,
review, and test planning. The developer remained responsible for
implementation decisions, code changes, and verification. The Code0
evidence and activities are documented above.
Future Improvements
- User authentication and individual user accounts.
- User-specific application data and dashboards.
- Application reminders and notifications.
- Pagination for larger application lists.
- Automated backend and frontend tests.
- Deployment and live hosting.
Author
Madhusudhan Kosari

GitHub: MadhusudhanKosari

Repository:
PlacementApplicationTracker