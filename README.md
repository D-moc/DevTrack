
# DevTrack

A full-stack software issue and bug management system built using the MERN stack.

DevTrack provides a centralized workspace for managing software projects, tracking bugs, organizing development tasks and monitoring project progress through an interactive analytics dashboard.

Developed as part of the Software Developer Internship technical assessment for Frigga Cloud Private Limited.

## Problem Statement

Managing software bugs, feature requests and development tasks across multiple projects can become difficult without a centralized tracking system.

DevTrack addresses this problem by providing a lightweight, secure and organized platform where developers can manage projects, prioritize issues, track progress and monitor development activities.

## Features

### Authentication and Security

- User registration and login
- JWT authentication using HttpOnly cookies
- Secure password hashing using bcrypt
- Protected frontend routes and backend APIs
- Persistent authentication sessions
- User-specific data isolation
- Authentication rate limiting
- Origin and request content-type validation

### Project Management

- Create, view, edit and delete projects
- Organize issues under individual projects
- Project-specific issue navigation
- Transactional deletion of projects and associated issues

### Issue Management

- Create, view, edit and delete issues
- Detailed issue information
- Issue status, priority and type management
- Search by title and description
- Filter by project, status, priority and type
- Server-side sorting and pagination
- Debounced search
- Deletion confirmation dialogs

### Dashboard and Analytics

- Total projects and issues
- Open and in-progress issue statistics
- Resolved and closed issue statistics
- Issue completion rate
- Interactive status distribution chart
- Priority distribution chart
- Recent development issues

### User Experience

- Responsive application layout
- Reusable UI components
- Loading, error and empty states
- Form validation and user feedback
- Toast notifications
- Route-level lazy loading


## Application Screenshots

The following screenshots demonstrate the actual DevTrack application, including authentication, project management, issue tracking, dashboard analytics and responsive design.

### Login

Secure user authentication with email and password.

![Login](docs/screenshots/login.png)

### Registration

User registration with input validation and password confirmation.

![Registration](docs/screenshots/register.png)

### Dashboard

Overview of projects, issues, completion rate, status distribution, priority distribution and recent issues.

![Dashboard](docs/screenshots/dashboard.png)

### Project Management

Centralized workspace for creating, viewing, updating and deleting software projects.

![Projects](docs/screenshots/projects.png)

### Issue Management

Issue tracking with search, filtering, sorting, status management and server-side pagination.

![Issues](docs/screenshots/issues.png)

### Create Issue

Issue creation form with project selection, title, description, type, priority and status.

![Create Issue](docs/screenshots/create-issue.png)

### Issue Details

Detailed issue information, including its associated project, description, priority, type and current status.

![Issue Details](docs/screenshots/issue-details.png)

### Responsive Design

Responsive application interface designed to support desktop and mobile screen sizes.

![Responsive View](docs/screenshots/responsive-view.png)


## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs, HttpOnly Cookies |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Validation | Express Validator |
| Security | Helmet, CORS, Express Rate Limit |
| Testing | Vitest, Supertest, MongoDB Memory Server |
| Development Tools | Git, GitHub, VS Code, Postman |
| AI Development Assistant | Code0 |

## System Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend]
    F <-->|REST API / JSON| B[Express Backend]
    B --> M[Authentication and Validation Middleware]
    M --> C[Controllers]
    C --> D[Mongoose Models]
    D <--> DB[(MongoDB Atlas)]
    C --> R[API Response]
    R --> F
```

The application follows a client-server architecture.

- The React frontend handles user interaction, routing, forms and visualizations.
- The Express backend handles business logic, authentication, authorization and REST APIs.
- MongoDB stores user accounts, projects and issues.
- Middleware handles authentication, validation, request security and centralized error handling.
- MongoDB transactions maintain consistency during issue creation and project deletion.

## Database Design

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    USER ||--o{ ISSUE : reports
    PROJECT ||--o{ ISSUE : contains

    USER {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        datetime createdAt
        datetime updatedAt
    }

    PROJECT {
        ObjectId _id PK
        string name
        string description
        ObjectId owner FK
        datetime createdAt
        datetime updatedAt
    }

    ISSUE {
        ObjectId _id PK
        string title
        string description
        ObjectId project FK
        ObjectId reporter FK
        string type
        string priority
        string status
        datetime createdAt
        datetime updatedAt
    }
```

### Issue Attributes

| Attribute | Supported Values |
|---|---|
| Status | Open, In Progress, Resolved, Closed |
| Priority | Low, Medium, High, Critical |
| Type | Bug, Feature, Improvement, Task |

Each project belongs to an authenticated user. Issues belong to projects and are accessible only within the owner's workspace.

## Project Structure

```text
DevTrack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.js
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── docs/
│   ├── screenshots/
│   ├── CODE0_USAGE.md
│   └── TESTING.md
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js compatible with the project's Vite and backend dependencies
- npm
- Git
- MongoDB Atlas account or transaction-capable MongoDB deployment

### MongoDB Requirements

DevTrack requires a MongoDB deployment that supports multi-document transactions.

Supported configurations:

- MongoDB Atlas (recommended)
- MongoDB replica set
- MongoDB sharded cluster

Standalone MongoDB is not supported for transaction-dependent operations.

Issue creation and project deletion use transactions to maintain data consistency and prevent orphaned issue records.

### 1. Clone the Repository

```bash
git clone https://github.com/D-moc/DevTrack.git
cd DevTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `backend/.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

Health endpoint:

http://localhost:5000/api/health

### 3. Frontend Setup

Open a separate terminal.

```bash
cd frontend
npm install
```

Create a `.env` file using `frontend/.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Application URL:

http://localhost:5173

### 4. Using the Application

1. Register a new account.
2. Log in to the personal workspace.
3. Create a development project.
4. Create issues under the project.
5. Assign issue types, priorities and statuses.
6. Search, filter and manage issues.
7. Monitor development progress using the dashboard.

## REST API Reference

Base URL: `http://localhost:5000/api`

### Health

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API and database health |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a user |
| POST | `/auth/login` | Authenticate a user |
| POST | `/auth/logout` | Clear authentication cookie |
| GET | `/auth/me` | Retrieve authenticated user |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | `/projects` | Retrieve user projects |
| POST | `/projects` | Create a project |
| GET | `/projects/:id` | Retrieve project details |
| PATCH | `/projects/:id` | Update a project |
| DELETE | `/projects/:id` | Delete project and associated issues |

### Issues

| Method | Endpoint | Description |
|---|---|---|
| GET | `/issues` | Retrieve filtered and paginated issues |
| POST | `/issues` | Create an issue |
| GET | `/issues/:id` | Retrieve issue details |
| PATCH | `/issues/:id` | Update an issue |
| DELETE | `/issues/:id` | Delete an issue |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/stats` | Retrieve workspace analytics |

### Issue Query Parameters

| Parameter | Description |
|---|---|
| search | Search title and description |
| project | Filter by project ID |
| status | Filter by issue status |
| priority | Filter by issue priority |
| type | Filter by issue type |
| sort | newest, oldest, recentlyUpdated, title |
| page | Page number |
| limit | Number of issues per page |

Example:

```http
GET /api/issues?status=OPEN&priority=HIGH&page=1&limit=10
```

Protected endpoints require a valid authentication cookie.

Mutation requests use `Content-Type: application/json`.
DELETE and logout requests include an empty JSON object when no request data is required.

## Security and Data Integrity

DevTrack implements:

- Password hashing using bcrypt.
- JWT verification and expiration.
- HttpOnly authentication cookies.
- Secure cookies in production.
- SameSite cookie protection.
- Configured CORS origin.
- Authentication rate limiting.
- Origin and JSON content-type validation.
- Server-side request validation.
- Resource ownership verification.
- Request-field whitelisting.
- Escaped and bounded search expressions.
- Centralized error handling.
- Transactional project deletion and issue creation.
- Environment-based secret management.

Private environment files and credentials are excluded from version control.

Production deployment requires HTTPS and appropriate frontend and backend origin configuration.

## Testing and Quality Assurance

DevTrack includes 68 automated backend integration tests covering:

| Module | Automated Tests |
|---|---:|
| API Health | 4 |
| Authentication | 12 |
| Project Management | 15 |
| Issue Management | 31 |
| Dashboard Analytics | 6 |
| Total | 68 |

The final Code0 review reported all 68 backend tests passing, along with successful frontend lint and production build checks.

Manual frontend and end-to-end testing was performed using PrivacyLens and DueLedger as sample projects, with 11 issues used during integration testing.

### Run Backend Tests

```bash
cd backend
npm test
```

### Frontend Code Quality

```bash
cd frontend
npm run lint
npm run build
```

### Production Preview

```bash
npm run preview -- --port 5173 --strictPort
```

Stop the frontend development server before starting the preview.

Detailed test cases, debugging activities, verification results and known limitations are available in [TESTING.md](docs/TESTING.md).

## AI-Assisted Development Experience

Code0 was used as an AI-assisted development and code review tool throughout the project.

Four meaningful development activities were performed:

| Activity | Purpose | Outcome |
|---|---|---|
| 1 | Architecture and database design review | Refined application structure and data relationships |
| 2 | Authentication and security review | Reviewed authentication controls and identified security limitations |
| 3 | Project and issue API review | Improved transactional data consistency and API verification |
| 4 | Full-stack code review | Identified deployment requirements, pagination issues and performance improvements |

AI recommendations were evaluated against the application requirements and existing implementation rather than accepted automatically.

Detailed prompts, findings, implementation decisions, independent verification and screenshots are available in [CODE0_USAGE.md](docs/CODE0_USAGE.md).

## Challenges and Solutions

### Transactional Data Consistency

Deleting projects and associated issues through separate database operations could leave inconsistent records if an operation failed.

MongoDB transactions were introduced to ensure atomic deletion. Issue creation also updates the parent project within a transaction to coordinate concurrent creation and deletion operations.

### Secure Resource Access

Users must not access projects or issues belonging to another account.

Ownership checks were implemented in backend queries, and automated integration tests cover unauthorized resource access.

### Search and Pagination

Fetching all issues at once would increase unnecessary data transfer.

Server-side filtering, sorting and pagination were implemented, together with debounced search and stale-response protection on the frontend.

### Frontend Loading Performance

The production build initially generated a large JavaScript bundle.

Route-level lazy loading was introduced for Dashboard, Projects and Issues to improve initial loading behavior.

## Known Limitations

- Workspaces are personal and do not support shared project membership.
- Real-time collaboration and notifications are not implemented.
- Issues cannot be transferred between projects.
- Email verification and password recovery are not implemented.
- Duplicate registration responses may reveal whether an email is registered.
- Logout clears the authentication cookie but does not revoke an already issued JWT.
- Automated frontend tests are not currently configured.
- Large-scale performance and load testing have not been performed.
- Transaction-dependent operations require a compatible MongoDB deployment.

## Future Enhancements

- Team workspaces and role-based permissions
- Issue assignment and comments
- Kanban board
- Activity history
- Email notifications
- Advanced search indexing
- Automated frontend testing
- CI/CD and production deployment

## Author

**Dinesh Bishokarma**

B.Tech – Electronics and Computer Engineering  
K. J. Somaiya College of Engineering  
Graduating Batch: 2027

GitHub: [D-moc](https://github.com/D-moc)

---

Developed for the Frigga Cloud Software Developer Internship Technical Assessment.
