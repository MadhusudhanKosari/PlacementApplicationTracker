
# PlaceTrack – Job Application Tracker

PlaceTrack is a MERN stack web application designed to help students and job seekers organize and track their job applications in one place.

Users can record company details, manage application statuses, track interview dates, save job posting links, and monitor their placement progress through a dashboard.

## Features

- Dashboard with application statistics.
- Add, view, edit, and delete job applications.
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Offer
  - Rejected
- Search applications by company name or job role.
- Filter applications by status.
- Store interview dates, job posting URLs, locations, and notes.
- Form validation and error handling.
- Responsive user interface.
- MongoDB persistence.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API
- express-validator

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Git and GitHub
- Postman
- VS Code
- Code0

## Project Structure

```text
PlacementApplicationTracker/
├── client/
│   └── src/
│       ├── services/
│       │   └── applicationService.js
│       ├── App.jsx
│       ├── App.css
│       └── index.css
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
│   ├── server.js
│   └── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/MadhusudhanKosari/PlacementApplicationTracker.git
cd PlacementApplicationTracker
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend setup

Open another terminal from the project root:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create an application |
| GET | `/` | Retrieve applications |
| GET | `/stats` | Retrieve dashboard statistics |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

### Search and filtering

- Search: `GET /api/applications?search=company`
- Status filter: `GET /api/applications?status=Interview`

## Validation and Error Handling

- Required company and job role fields.
- Application status restricted to supported values.
- Date and URL validation.
- Field length restrictions.
- Invalid MongoDB ID handling.
- Appropriate HTTP status codes and error responses.
- Request body size limit.

## Screenshots

Add application screenshots here after capturing the final UI.

## AI-Assisted Development

Code0 in VS Code was used for selected code review and development assistance. Its actual usage, suggestions, independent verification, and outcomes will be documented separately.

## Future Improvements

- User authentication.
- Individual user dashboards.
- Application reminders.
- Deployment and live hosting.

## Author

**Madhusudhan Kosari**

GitHub: https://github.com/MadhusudhanKosari
