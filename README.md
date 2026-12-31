# TaskFlow

TaskFlow is a responsive MERN-stack task and project management application built for a Software Developer Intern technical assessment. It provides JWT-authenticated personal workspaces for projects, tasks, deadlines, priorities, progress and account security.

## Problem statement

Teams and individuals need a simple workspace that makes ownership, status and deadlines visible without complex setup. TaskFlow centralizes project planning and task execution in a secure, responsive web application.

## Features

- Registration, login, logout and protected dashboard routes
- Project creation, editing, deletion and individual project views
- Task creation, editing, deletion, search, status/priority filters and sorting
- Dashboard totals, overdue tasks, completion percentage, recent work and deadlines
- Profile editing and secure password changes
- Ownership checks so users cannot access or modify another user's data
- Responsive desktop, tablet and mobile layouts

## Technology stack

- React 18, Vite, JavaScript, Tailwind CSS, React Router, Axios, Lucide React
- Node.js, Express 5, JWT, bcryptjs
- MongoDB and Mongoose
- Git/GitHub

## Project structure

```text
taskflow/
├── client/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Authentication state
│   │   ├── layouts/      # Dashboard shell
│   │   ├── pages/        # Route-level screens
│   │   ├── services/     # Axios API client
│   │   └── assets/       # Static assets
│   └── vite.config.js
├── server/
│   ├── src/config/       # MongoDB connection
│   ├── src/controllers/  # Request/response workflow
│   ├── src/middleware/   # JWT auth and errors
│   ├── src/models/       # Mongoose schemas
│   ├── src/routes/       # REST endpoints
│   └── src/utils/        # Shared backend utilities
└── package.json
```

## Architecture

The React client uses route-level pages, reusable components and an authentication context. Axios attaches the JWT to private requests. Express validates requests and routes them through controllers; authentication middleware identifies the user, while controllers enforce ownership with `userId` filters. Mongoose stores and relates users, projects and tasks. Centralized Express error handling returns consistent JSON responses.

## Installation

Prerequisites: Node.js 18+, npm and MongoDB (local or Atlas).

```powershell
cd "C:\Users\Namratha K N\OneDrive\Desktop\management"
npm install
npm install --prefix server
npm install --prefix client
```

## Environment setup

Copy the examples and set real values:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Local development environment files are created by the commands above and are ignored by Git. Ensure MongoDB is running at `MONGODB_URI` before starting the API.

`server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

`client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files. Generate a strong secret, for example with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

## Run the application

From the root:

```powershell
npm run dev
```

This starts the API on `http://localhost:5000` and Vite on `http://localhost:5173`.

Run separately if preferred:

```powershell
npm run dev --prefix server
npm run dev --prefix client
```

Build the client:

```powershell
npm run build
```

## API endpoints

All private endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get authenticated user |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List owned projects |
| GET | `/api/projects/:id` | Get owned project and tasks |
| PUT | `/api/projects/:id` | Update owned project |
| DELETE | `/api/projects/:id` | Delete owned project and its tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List/search/filter/sort owned tasks |
| GET | `/api/tasks/:id` | Get owned task |
| PUT | `/api/tasks/:id` | Update owned task |
| DELETE | `/api/tasks/:id` | Delete owned task |
| GET | `/api/users/profile` | Get profile |
| PUT | `/api/users/profile` | Update name/job title/bio |
| PUT | `/api/users/change-password` | Change password |

Example task query: `/api/tasks?status=In%20Progress&priority=High&sort=dueDate&search=website`.

## Testing

1. Register a unique user and confirm a JWT is returned.
2. Log in and verify invalid credentials return `401`.
3. Create, edit and delete projects.
4. Create, edit and delete tasks, including project association.
5. Verify search, status/priority filters and sorting in the Tasks page.
6. Verify private routes redirect unauthenticated users.
7. Attempt to access another user's IDs and confirm `404`.
8. Submit invalid/empty forms and confirm validation messages.
9. Stop MongoDB or provide an invalid URI and confirm startup fails with a clear message.

API responses can be validated with Postman or a similar REST client. The MongoDB-backed integration checks require a running MongoDB instance.

## Screenshots

Add application screenshots here after running and capturing:

- Landing page
- Dashboard
- Projects
- Tasks
- Profile

## Known limitations

- MongoDB must be running separately.
- Task comments, attachments, notifications and multi-user project collaboration are not included.
- This assessment build uses a single-user personal workspace per account.

## Code0 AI development experience

Code0 was not available as an invoked tool in this development session, so no Code0-assisted activities are claimed. The application was implemented and reviewed directly using the available workspace tools. If Code0 is enabled later, document only actual activities, for example:

1. Record the exact task performed with Code0.
2. Record how Code0 assisted.
3. Record what was independently verified.
4. Record the resulting outcome.

Do not copy the template above as evidence of use.

## Important implementation notes

- Passwords are hashed with bcrypt before storage and are excluded from normal queries.
- JWTs are verified by `protect`, and private resources are always queried with the authenticated `userId`.
- Project deletion removes only that user's tasks belonging to that project.
- React escapes rendered user input, and API validation rejects invalid values.
- Secrets remain in environment variables; `.env` files are ignored by Git.
